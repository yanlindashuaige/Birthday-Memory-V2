from __future__ import annotations

import math
import os
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(r"C:\Users\23573\Documents\deepseek-harness\default-workspace\birthday-memory-v2-staging\assets\photos")
OUT.mkdir(parents=True, exist_ok=True)

W, H = 900, 1200
random.seed(20261215)
np.random.seed(20261215)

PALETTES = [
    {"top": (246, 236, 220), "bottom": (217, 185, 160), "accent": (169, 104, 98), "soft": (231, 198, 191)},
    {"top": (239, 229, 211), "bottom": (202, 177, 142), "accent": (122, 101, 85), "soft": (220, 200, 170)},
    {"top": (245, 228, 219), "bottom": (203, 157, 150), "accent": (136, 76, 72), "soft": (231, 198, 191)},
    {"top": (235, 234, 218), "bottom": (178, 191, 166), "accent": (92, 112, 86), "soft": (209, 219, 198)},
    {"top": (236, 223, 207), "bottom": (171, 142, 124), "accent": (93, 73, 60), "soft": (203, 180, 158)},
    {"top": (248, 239, 226), "bottom": (190, 166, 149), "accent": (150, 94, 89), "soft": (229, 208, 192)},
    {"top": (231, 225, 208), "bottom": (160, 172, 151), "accent": (75, 97, 73), "soft": (194, 206, 181)},
    {"top": (242, 231, 222), "bottom": (185, 152, 146), "accent": (112, 70, 70), "soft": (219, 185, 181)},
]

GEORGIA = r"C:\Windows\Fonts\georgia.ttf"
GEORGIA_BOLD = r"C:\Windows\Fonts\georgiab.ttf"
MSYH = r"C:\Windows\Fonts\msyh.ttc"
MSYH_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def hex_to_rgba(color, alpha=255):
    return (color[0], color[1], color[2], alpha)


def vertical_gradient(top, bottom):
    arr = np.zeros((H, W, 3), dtype=np.float32)
    for y in range(H):
        t = y / (H - 1)
        eased = t * t * (3 - 2 * t)
        for c in range(3):
            arr[y, :, c] = top[c] * (1 - eased) + bottom[c] * eased
    # Soft light from top-left.
    yy, xx = np.mgrid[0:H, 0:W]
    light = np.clip(1.12 - (xx / W) * 0.24 - (yy / H) * 0.12, 0.72, 1.14)
    arr *= light[:, :, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


def add_grain(image: Image.Image, amount=5.2):
    arr = np.asarray(image).astype(np.int16)
    noise = np.random.normal(0, amount, (H, W, 1))
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def spaced_text(draw, position, text, font, fill, spacing=4):
    x, y = position
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        box = draw.textbbox((0, 0), char, font=font)
        x += (box[2] - box[0]) + spacing
    return x


def bezier(points, steps=100):
    if len(points) == 3:
        p0, p1, p2 = points
        return [
            (
                (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
                (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1],
            )
            for t in np.linspace(0, 1, steps)
        ]
    p0, p1, p2, p3 = points
    return [
        (
            (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0] + 3 * (1 - t) * t ** 2 * p2[0] + t ** 3 * p3[0],
            (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1] + 3 * (1 - t) * t ** 2 * p2[1] + t ** 3 * p3[1],
        )
        for t in np.linspace(0, 1, steps)
    ]


def draw_botanical(draw, origin, scale, color, flip=1):
    x, y = origin
    stem = bezier(
        [
            (x, y + 260 * scale),
            (x + 40 * flip * scale, y + 140 * scale),
            (x - 20 * flip * scale, y + 40 * scale),
            (x + 55 * flip * scale, y - 90 * scale),
        ]
    )
    draw.line(stem, fill=color, width=max(1, int(1.4 * scale)), joint="curve")
    for idx, t in enumerate([0.3, 0.46, 0.62, 0.78]):
        px, py = stem[int(t * (len(stem) - 1))]
        direction = -1 if idx % 2 else 1
        end = (
            px + direction * 74 * flip * scale,
            py - 36 * scale - idx * 3,
        )
        ctrl = (px + direction * 30 * flip * scale, py - 46 * scale)
        branch = bezier([(px, py), ctrl, end], 24)
        draw.line(branch, fill=color, width=max(1, int(1.1 * scale)))
        ex, ey = end
        draw.ellipse(
            (ex - 9 * scale, ey - 6 * scale, ex + 9 * scale, ey + 6 * scale),
            outline=color,
            width=max(1, int(1.0 * scale)),
        )


def draw_motif(base, index, palette):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    accent = hex_to_rgba(palette["accent"], 58)
    accent_soft = hex_to_rgba(palette["accent"], 27)
    white = (255, 252, 245, 38)
    ink = hex_to_rgba(palette["accent"], 120)
    motif = index % 6

    if motif == 0:
        # Sun and horizon.
        draw.ellipse((118, 214, 620, 716), fill=hex_to_rgba(palette["soft"], 90))
        draw.ellipse((238, 334, 500, 596), outline=accent, width=2)
        for k in range(6):
            y = 760 + k * 26
            draw.line((90 + k * 12, y, W - 90 - k * 8, y), fill=accent_soft, width=1)
        draw.line((90, 732, W - 90, 732), fill=hex_to_rgba(palette["accent"], 100), width=2)
        draw_botanical(draw, (700, 860), 0.85, accent, flip=-1)
    elif motif == 1:
        # Arched window and light.
        draw.rounded_rectangle((155, 175, 630, 880), radius=230, outline=accent, width=2)
        draw.rounded_rectangle((196, 216, 589, 839), radius=200, fill=white, outline=accent_soft, width=1)
        draw.line((392, 610, 392, 900), fill=accent_soft, width=1)
        draw.line((180, 610, 605, 610), fill=accent_soft, width=1)
        for k in range(5):
            draw.arc((120 + k * 13, 140 + k * 13, 665 - k * 8, 920 - k * 8), 205, 338, fill=(255, 250, 240, 34), width=2)
        draw_botanical(draw, (720, 930), 0.72, accent_soft, flip=-1)
    elif motif == 2:
        # Constellation and tiny stars.
        points = [(130, 330), (280, 230), (430, 360), (590, 210), (742, 330), (690, 560), (470, 660), (278, 570)]
        for i in range(len(points) - 1):
            draw.line((points[i], points[i + 1]), fill=accent_soft, width=1)
        for i, (x, y) in enumerate(points):
            radius = 4 if i % 2 else 6
            draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=accent)
            if i % 3 == 0:
                draw.line((x - 14, y, x + 14, y), fill=accent_soft, width=1)
                draw.line((x, y - 14, x, y + 14), fill=accent_soft, width=1)
        for _ in range(44):
            x = random.randint(90, W - 90)
            y = random.randint(120, 840)
            r = random.choice([1, 1, 1, 2])
            draw.ellipse((x - r, y - r, x + r, y + r), fill=(255, 250, 240, random.randint(30, 75)))
        draw_botanical(draw, (760, 1050), 0.82, accent, flip=-1)
    elif motif == 3:
        # Layered frames and a soft block.
        draw.rectangle((125, 195, 610, 760), outline=accent, width=2)
        draw.rectangle((180, 250, 665, 815), outline=accent_soft, width=1)
        draw.rectangle((250, 320, 760, 880), fill=(255, 252, 245, 28), outline=accent_soft, width=1)
        draw.line((140, 880, 760, 880), fill=accent, width=2)
        draw.line((140, 904, 470, 904), fill=accent_soft, width=1)
        draw_botanical(draw, (720, 1030), 0.68, accent_soft, flip=-1)
    elif motif == 4:
        # Ribbon / path.
        ribbon = bezier([(80, 860), (300, 540), (560, 700), (820, 320)], 150)
        draw.line(ribbon, fill=hex_to_rgba(palette["accent"], 84), width=22, joint="curve")
        draw.line(ribbon, fill=(255, 252, 245, 50), width=1, joint="curve")
        for t in [0.18, 0.38, 0.58, 0.78]:
            x, y = ribbon[int(t * (len(ribbon) - 1))]
            draw.ellipse((x - 7, y - 7, x + 7, y + 7), fill=(255, 252, 245, 55), outline=accent_soft, width=1)
        draw.ellipse((520, 150, 800, 430), outline=accent_soft, width=2)
        draw_botanical(draw, (180, 1040), 0.7, accent_soft, flip=1)
    else:
        # Quiet grid / windowpane.
        for k in range(5):
            y = 220 + k * 110
            draw.line((110, y, 790, y - 40), fill=accent_soft, width=1)
        for k in range(4):
            x = 210 + k * 145
            draw.line((x, 180, x - 60, 820), fill=accent_soft, width=1)
        draw.ellipse((510, 470, 750, 710), fill=hex_to_rgba(palette["soft"], 70))
        draw.ellipse((550, 510, 710, 670), outline=accent, width=2)
        draw_botanical(draw, (760, 1020), 0.72, accent, flip=-1)

    # Soft blurred wash behind.
    wash = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wash_draw = ImageDraw.Draw(wash)
    wash_draw.ellipse((-160, 520, 520, 1180), fill=hex_to_rgba(palette["soft"], 45))
    wash_draw.ellipse((480, -160, 1110, 470), fill=(255, 253, 246, 34))
    wash = wash.filter(ImageFilter.GaussianBlur(55))
    overlay = Image.alpha_composite(wash, overlay)
    return overlay


def make_photo(index: int):
    palette = PALETTES[(index - 1) % len(PALETTES)]
    base = vertical_gradient(palette["top"], palette["bottom"])
    overlay = draw_motif(base, index, palette)
    image = Image.alpha_composite(base.convert("RGBA"), overlay)

    # Inner paper frame.
    frame = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    frame_draw = ImageDraw.Draw(frame)
    frame_draw.rectangle((54, 54, W - 54, H - 54), outline=(255, 251, 243, 82), width=1)
    frame_draw.rectangle((64, 64, W - 64, H - 64), outline=hex_to_rgba(palette["accent"], 25), width=1)
    image = Image.alpha_composite(image, frame)

    draw = ImageDraw.Draw(image)
    number_font = load_font(GEORGIA, 210)
    label_font = load_font(GEORGIA, 22)
    cn_font = load_font(MSYH, 24)
    tiny_font = load_font(MSYH, 15)

    # Big translucent index.
    number_text = f"{index:02d}"
    bbox = draw.textbbox((0, 0), number_text, font=number_font)
    number_width = bbox[2] - bbox[0]
    draw.text(
        (W - 92 - number_width, H - 350),
        number_text,
        font=number_font,
        fill=hex_to_rgba(palette["accent"], 52),
    )

    spaced_text(draw, (96, 92), "BIRTHDAY MEMORY", label_font, hex_to_rgba(palette["accent"], 155), 5)
    spaced_text(draw, (96, 122), "PHOTO PLACEHOLDER", tiny_font, hex_to_rgba(palette["accent"], 105), 3)

    draw.text((96, H - 152), "照片占位", font=cn_font, fill=hex_to_rgba(palette["accent"], 150))
    draw.text((96, H - 116), f"替换 assets/photos/photo-{index:02d}.jpg", font=tiny_font, fill=hex_to_rgba(palette["accent"], 100))

    # Small hand-drawn star.
    sx, sy = W - 128, 126
    draw.line((sx - 12, sy, sx + 12, sy), fill=hex_to_rgba(palette["accent"], 90), width=1)
    draw.line((sx, sy - 12, sx, sy + 12), fill=hex_to_rgba(palette["accent"], 90), width=1)
    draw.line((sx - 8, sy - 8, sx + 8, sy + 8), fill=hex_to_rgba(palette["accent"], 45), width=1)
    draw.line((sx + 8, sy - 8, sx - 8, sy + 8), fill=hex_to_rgba(palette["accent"], 45), width=1)

    image = add_grain(image.convert("RGB"), 4.6)
    out = OUT / f"photo-{index:02d}.jpg"
    image.save(out, "JPEG", quality=86, optimize=True, progressive=True)
    return out


def main():
    paths = [make_photo(i) for i in range(1, 21)]
    total = sum(p.stat().st_size for p in paths)
    print(f"Generated {len(paths)} photos, total {total / 1024 / 1024:.2f} MB")
    for p in paths:
        print(f"{p.name}: {p.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
