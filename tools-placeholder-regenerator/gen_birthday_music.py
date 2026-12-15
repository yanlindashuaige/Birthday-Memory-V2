from __future__ import annotations

import subprocess
from pathlib import Path

import numpy as np

SR = 44100
DURATION = 48.0
SAMPLES = int(SR * DURATION)
OUT_DIR = Path(r"C:\Users\23573\Documents\deepseek-harness\default-workspace\birthday-memory-v2-staging\assets\music")
OUT_DIR.mkdir(parents=True, exist_ok=True)
WAV = OUT_DIR / "gentle-music-placeholder.wav"
MP3 = OUT_DIR / "gentle-music.mp3"
FFMPEG = r"C:\Users\23573\AppData\Roaming\bilibili\ffmpeg\ffmpeg.exe"

rng = np.random.default_rng(20261215)
t = np.arange(SAMPLES, dtype=np.float64) / SR


def midi_to_hz(note: int) -> float:
    return 440.0 * (2.0 ** ((note - 69) / 12.0))


def stereo_pan(signal: np.ndarray, pan: float) -> np.ndarray:
    """pan from -1 (left) to 1 (right), equal power."""
    angle = (pan + 1) * np.pi / 4
    left = signal * np.cos(angle)
    right = signal * np.sin(angle)
    return np.column_stack([left, right])


def smooth_envelope(length: int, attack: float, release: float) -> np.ndarray:
    env = np.ones(length, dtype=np.float64)
    a = min(length, int(attack * SR))
    r = min(length, int(release * SR))
    if a > 0:
        env[:a] = np.sin(np.linspace(0, np.pi / 2, a)) ** 2
    if r > 0:
        env[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2
    return env


def pad_note(freq: float, duration: float, gain: float) -> np.ndarray:
    length = int(duration * SR)
    local_t = np.arange(length) / SR
    # Warm additive pad: fundamental plus soft upper harmonics.
    wave = (
        np.sin(2 * np.pi * freq * local_t)
        + 0.24 * np.sin(2 * np.pi * freq * 2.001 * local_t)
        + 0.10 * np.sin(2 * np.pi * freq * 3.002 * local_t)
        + 0.05 * np.sin(2 * np.pi * freq * 4.004 * local_t)
    )
    # Gentle slow movement.
    wave *= 1.0 + 0.045 * np.sin(2 * np.pi * 0.11 * local_t + rng.random() * 6)
    env = smooth_envelope(length, 2.2, 3.2)
    return wave * env * gain


def pluck_note(freq: float, duration: float, gain: float) -> np.ndarray:
    length = int(duration * SR)
    local_t = np.arange(length) / SR
    attack = 0.012
    decay = np.exp(-local_t * 2.35)
    decay[: int(attack * SR)] *= np.linspace(0, 1, int(attack * SR))
    # Slightly inharmonic partials give a felt-piano-ish tone.
    wave = (
        1.00 * np.sin(2 * np.pi * freq * local_t)
        + 0.34 * np.sin(2 * np.pi * freq * 2.002 * local_t)
        + 0.15 * np.sin(2 * np.pi * freq * 3.006 * local_t)
        + 0.06 * np.sin(2 * np.pi * freq * 4.01 * local_t)
        + 0.025 * np.sin(2 * np.pi * freq * 6.02 * local_t)
    )
    felt = 1.0 + 0.012 * np.sin(2 * np.pi * 2.7 * local_t)
    return wave * decay * gain * felt


mix = np.zeros((SAMPLES, 2), dtype=np.float64)

# 6 slow chords, 8 seconds each: Fmaj7, Cmaj7/E, Dm7, Bbmaj7, Fmaj7, Cmaj7.
chords = [
    (53, [53, 57, 60, 64]),   # F3 A3 C4 E4
    (52, [52, 55, 59, 60]),   # E3 G3 B3 C4
    (50, [50, 53, 57, 60]),   # D3 F3 A3 C4
    (46, [46, 50, 53, 57]),   # Bb2 D3 F3 A3
    (53, [53, 57, 60, 64]),
    (52, [52, 55, 59, 64]),   # Cmaj7 with E on top
]
chord_starts = [0, 8, 16, 24, 32, 40]

for start, (root, notes) in zip(chord_starts, chords):
    for i, note in enumerate(notes):
        freq = midi_to_hz(note)
        gain = 0.045 if i else 0.052
        pad = pad_note(freq, 10.0, gain)
        begin = int(start * SR)
        end = min(SAMPLES, begin + len(pad))
        if end > begin:
            panned = stereo_pan(pad[: end - begin], -0.42 + i * 0.28)
            mix[begin:end] += panned
    # Sub root an octave below.
    sub = pad_note(midi_to_hz(root - 12), 9.0, 0.038)
    begin = int(start * SR)
    end = min(SAMPLES, begin + len(sub))
    mix[begin:end] += stereo_pan(sub[: end - begin], 0)

# Arpeggio: one soft note every half second, using chord tones plus occasional extensions.
note_patterns = [
    [65, 69, 72, 76, 72, 69, 65, 69, 72, 76, 79, 76, 72, 69, 72, 65],
    [64, 67, 71, 72, 76, 72, 71, 67, 64, 67, 71, 76, 79, 76, 72, 67],
    [62, 65, 69, 72, 76, 72, 69, 65, 62, 65, 69, 74, 77, 74, 69, 65],
    [58, 62, 65, 69, 72, 69, 65, 62, 58, 62, 65, 70, 74, 70, 65, 62],
]

for chord_index, start in enumerate(chord_starts):
    pattern = note_patterns[chord_index % len(note_patterns)]
    for step in range(16):
        note_time = start + step * 0.5
        if note_time >= DURATION - 3:
            continue
        note = pattern[step] + (12 if step in (5, 11) else 0)
        freq = midi_to_hz(note)
        gain = 0.055 + (0.014 if step in (0, 8) else 0)
        pluck = pluck_note(freq, 3.0, gain)
        begin = int(note_time * SR)
        end = min(SAMPLES, begin + len(pluck))
        pan = -0.28 + (step / 15) * 0.56
        mix[begin:end] += stereo_pan(pluck[: end - begin], pan)

# Sparse high melody, every four seconds.
melody = [
    (0.0, 81, 0.030), (4.0, 79, 0.024), (8.0, 76, 0.028), (14.0, 84, 0.022),
    (16.0, 81, 0.028), (22.0, 77, 0.022), (24.0, 79, 0.026), (30.0, 74, 0.020),
    (32.0, 76, 0.027), (36.0, 81, 0.024), (40.0, 79, 0.026), (44.0, 76, 0.018),
]
for start, note, gain in melody:
    tone = pluck_note(midi_to_hz(note), 4.0, gain)
    begin = int(start * SR)
    end = min(SAMPLES, begin + len(tone))
    mix[begin:end] += stereo_pan(tone[: end - begin], 0.22)

# Very quiet airy high shimmer.
shimmer = (
    np.sin(2 * np.pi * 1318.5 * t) * 0.0035
    + np.sin(2 * np.pi * 1760.0 * t + 1.2) * 0.0024
) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t + 0.8))
mix[:, 0] += shimmer * 0.9
mix[:, 1] += shimmer * 0.7

# Simple stereo echoes / air.
def add_echo(signal: np.ndarray, delay: float, gain: float, cross=False) -> None:
    offset = int(delay * SR)
    if offset <= 0 or offset >= SAMPLES:
        return
    src = signal[:-offset]
    if cross:
        mix[offset:, 0] += src[:, 1] * gain
        mix[offset:, 1] += src[:, 0] * gain
    else:
        mix[offset:] += src * gain


add_echo(mix, 0.19, 0.12)
add_echo(mix, 0.37, 0.075, cross=True)
add_echo(mix, 0.61, 0.045)

# Soft low-pass with FFT to remove harshness.
freqs = np.fft.rfftfreq(SAMPLES, 1.0 / SR)
mask = 1.0 / (1.0 + (freqs / 4200.0) ** 3)
for channel in range(2):
    spectrum = np.fft.rfft(mix[:, channel])
    mix[:, channel] = np.fft.irfft(spectrum * mask, n=SAMPLES)

# Gentle master fades (helps the MP3 loop restart smoothly).
fade_in = int(1.6 * SR)
fade_out = int(2.8 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None] ** 1.3
mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None] ** 1.1

# Normalize and add a whisper of seeded noise for a papery room tone.
mix /= max(1e-9, np.max(np.abs(mix)))
mix *= 0.82
room = rng.normal(0, 0.0009, (SAMPLES, 2))
mix += room

mix = np.clip(mix, -1.0, 1.0)
pcm = (mix * 32767).astype(np.int16)

# Write wav without external libraries.
import wave

with wave.open(str(WAV), "wb") as handle:
    handle.setnchannels(2)
    handle.setsampwidth(2)
    handle.setframerate(SR)
    handle.writeframes(pcm.tobytes())

print(f"WAV written: {WAV.stat().st_size / 1024 / 1024:.2f} MB")

cmd = [
    FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
    "-i", str(WAV), "-codec:a", "libmp3lame", "-b:a", "96k",
    "-ar", str(SR), "-ac", "2", str(MP3)
]
result = subprocess.run(cmd, capture_output=True, text=True)
if result.returncode != 0:
    print("FFMPEG STDERR:", result.stderr)
    raise SystemExit(result.returncode)

WAV.unlink(missing_ok=True)
print(f"MP3 written: {MP3} ({MP3.stat().st_size / 1024:.1f} KB)")
