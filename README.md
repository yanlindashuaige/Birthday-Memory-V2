# Birthday Memory V2.0

一份藏在纸张、照片和五颗星星里的生日回忆手账。纯前端静态网页（HTML + CSS + 原生 JavaScript），无框架、无后端，可直接部署到腾讯云 EdgeOne Pages，也适合用 NFC 标签 + 二维码分享到手机。

> V1.0 完整保留，V2.0 独立存在于本文件夹，两者互不影响。

---

## 目录

- [快速预览](#快速预览)
- [用 VS Code 打开项目](#用-vs-code-打开项目)
- [用 Live Server 本地预览](#用-live-server-本地预览)
- [项目结构](#项目结构)
- [如何替换 20 张照片](#如何替换-20-张照片)
- [如何修改文字与回忆](#如何修改文字与回忆)
- [如何替换生日信](#如何替换生日信)
- [如何修改默契测试题目](#如何修改默契测试题目)
- [如何添加背景音乐](#如何添加背景音乐)
- [如何改未来约定](#如何改未来约定)
- [五颗星星与隐藏结局](#五颗星星与隐藏结局)
- [如何部署到腾讯云 EdgeOne Pages](#如何部署到腾讯云-edgeone-pages)
- [如何保留原网址并更新线上网页](#如何保留原网址并更新线上网页)
- [Git 与 GitHub 版本管理](#git-与-github-版本管理)

---

## 快速预览

最简单的方式：用任意支持拖拽的浏览器直接打开本文件夹里的 `index.html`，或用 VS Code 的 Live Server。

已内置的内容：
- 20 张原创占位抽象图（`assets/photos/photo-01.jpg` ~ `photo-20.jpg`），替换成合影即可。
- 一段原创轻柔背景音乐（`assets/music/gentle-music.mp3`），通过右上角音乐按钮播放。
- 6 个章节、随机回忆抽签、默契小测试、4 条未来约定、五颗星星与隐藏结局。
- 进度保存在浏览器 `localStorage`，刷新后仍保留。

---

## 用 VS Code 打开项目

1. 打开 VS Code。
2. 菜单 `文件 → 打开文件夹…`，选择 `D:\Birthday-Memory-V2`。
3. 单击左侧文件列表中的 `index.html`，按 `Ctrl + K` 再按 `O`（或在编辑区右键 → “在默认浏览器打开”）即可查看。

## 用 Live Server 本地预览

1. 确认 VS Code 已安装扩展 **Live Server**（作者 Ritwick Dey）。
2. 在 `index.html` 上右键 → **Open with Live Server**。
3. 浏览器会自动打开 `http://127.0.0.1:5500/index.html`。

> Live Server 的优势：修改代码保存后浏览器自动刷新；音乐、图片都走 `http` 协议，可正常播放与读取 localStorage。

---

## 项目结构

```
D:\Birthday-Memory-V2\
├── index.html            # 页面骨架 + 六个章节 + 灯箱 + 彩带
├── style.css             # 全部样式（手账风、响应式、动画）
├── script.js             # 内容配置 + 全部交互逻辑
├── README.md             # 本说明
├── .gitignore            # Git 忽略规则
├── assets/
│   ├── photos/           # 20 张照片（photo-01.jpg ~ photo-20.jpg）
│   ├── music/            # 背景音乐（gentle-music.mp3）
│   └── decorations/      # 装饰资源（favicon.svg 等）
└── tools-placeholder-regenerator/
    └── gen_birthday_*.py # 可选：重新生成占位图 / 占位音乐的工具（Python）
```

> 所有资源路径都是相对路径，复制整个文件夹即可部署，无需改代码。

---

## 如何替换 20 张照片

`script.js` 顶部的 `photoData` 数组集中管理所有照片。每张照片是一个对象：

```js
{
  id: 'photo-01',
  src: 'assets/photos/photo-01.jpg',   // 图片路径
  date: '20XX.XX.XX',                  // 日期
  title: '光落在你肩上的那天',           // 标题
  note: '示例留言：……',                // 专属留言
  alt: '示例照片 01：……',              // 无障碍描述
  layout: 'feature',                   // 布局：feature/portrait/square/landscape/tall
  tilt: -0.6,                          // 倾斜角度（度）
  secret: true,                        // true = 连续点三次触发隐藏留言
  secretMessage: '……',                 // 隐藏留言文字
  // star: true                        // 可在一张照片上放第二颗星星
}
```

两种替换方式，选其一：

1. **只换图片**：把你的照片命名为 `photo-01.jpg` … `photo-20.jpg`，覆盖 `assets/photos/` 里同名文件即可。文件名必须与 `src` 一致。
2. **改对象**：直接改每条数据的 `src / date / title / note / alt / layout / tilt`，任你增删条目。

> 照片缺失时会显示精致的占位卡片，不会出现“破图”。手机端精选 3 张大图横向滑动，其余照片瀑布错落排列。

**精选图**：`layout: 'feature'` 的图片（默认前 3 张）会以较大尺寸展示在照片墙顶部。
**三连击彩蛋**：默认 `photo-07` 设置了 `secret: true`，连续点三次会揭示隐藏留言。
**第二颗星星**：默认放在 `photo-13` 上（见下方“五颗星星”）。

---

## 如何修改文字与回忆

所有可编辑内容几乎都集中在 `script.js` 顶部，无需改 HTML：

| 常量 | 作用 |
| --- | --- |
| `SITE` | 基础信息、分享文案、终章祝福语 |
| `photoData` | 20 张照片 |
| `memories` | 第三章时间轴节点 |
| `randomMemories` | 第四章随机回忆抽签 |
| `quizQuestions` | 第四章默契测试题目 |
| `futurePromises` | 第四章未来约定 |
| `birthdayLetter` | 第五章生日信正文 |
| `starHints` | 星星收集册线索 |
| `hiddenEnding` | 终章隐藏结局的内容 |

文案中都标注了 `【占位】` 或 `示例`，直接替换成真实内容即可。

---

## 如何替换生日信

打开 `script.js`，找到 `birthdayLetter` 数组，每个字符串是一段；`birthdaySignature` 是落款。改动保存后，重开信封（或点“重播打字效果”）即可看到新内容。

> 信纸以打字机效果逐字呈现；点“直接展开全文”可瞬间看完整封信，可反复“重播”。

---

## 如何修改默契测试题目

在 `quizQuestions` 数组中增删题目。每题格式：

```js
{
  question: '题目文字',
  options: ['选项A', '选项B', '选项C'],
  correct: 0,               // 正确选项的下标（从 0 开始）
  feedbackCorrect: '答对时的反馈',
  feedbackWrong: '答错时的反馈',
  explanation: '补充说明'
}
```

完成测试后会解锁第四颗星星。已保存的答题进度存在 localStorage，想重测可点“再测一次”或清除站点数据。

---

## 如何添加背景音乐

默认路径 `assets/music/gentle-music.mp3`（已内置一首原创占位曲）。

- 想换歌：把 MP3 命名为 `gentle-music.mp3` 覆盖即可，或修改 `SITE.musicSrc`。
- 想清空音乐：删除该文件即可，其他功能不受影响。
- 设置：默认不自动播放，必须点击右上角音乐按钮（符合浏览器自动播放策略）；测量表明即使文件缺失也只会提示，不报错、不影响其他功能。

> 请使用自己购买版权或原创的音乐，不要直接使用受版权保护的商业歌曲。

---

## 如何改未来约定

在 `futurePromises` 数组中修改标题、备注或增删条目。每条可点击盖章，状态保存在 localStorage。全部盖章后「第五颗星星」虽独立点按，但整章完成感增强。

---

## 五颗星星与隐藏结局

五颗星星的位置与线索：

| # | 位置 | 说明 |
| --- | --- | --- |
| 1 | 开场装饰里的微光 | 开场页右上，一颗会闪烁的星 |
| 2 | 照片墙里 | 默认在 `photo-13` 卡片上 |
| 3 | 随机回忆区域 | 抽签纸条堆旁边 |
| 4 | 默契测试 | 答完题后出现在结果页 |
| 5 | 未来约定区 | 标题旁边的小星星 |

- 星星收集进度显示在「第四章」的收集册里（`0/5`），集满 5 颗后，「隐藏结局」章节会亮起。
- 收集与约定进度都保存在 localStorage。
- 隐藏结局内容是：隐藏生日信 + 特别合照与留言 + 一段未来约定，可在 `hiddenEnding` 中修改。

---

## 如何部署到腾讯云 EdgeOne Pages

本项目是纯静态站点，可直接部署。

推荐流程（EdgeOne Pages 静态托管）：

1. 登录腾讯云控制台，进入 **EdgeOne**（边缘安全加速平台）。
2. 选择 **站点 → Pages**（或产品里的“静态网页托管”），新建一个项目，绑定一个域名。
3. 上传方式任选：
   - **上传本地文件夹**：把本项目文件夹整体打包上传（直接在 `D:\Birthday-Memory-V2` 选择、上传 `index.html` + `assets/` 即可）。
   - **绑定 Git 仓库**：把本项目推到你自己的 GitHub 私有仓库，EdgeOne 选择该仓库自动构建部署。
4. 构建/上传完成后，EdgeOne 会给出访问地址（通常带 `pages.dev` 之类后缀，或你绑定的域名）。
5. 因为全站都是相对路径，无需配置路由。

> NFC 标签写入上面的访问 URL，朋友碰一碰即可打开；也可用二维码生成工具把该 URL 生成二维码。

---

## 如何保留原网址并更新线上网页

EdgeOne Pages 默认“换域即换地址”，若想保留原网址、只更新内容：

1. 在 EdgeOne Pages 项目设置里，**不要删除原项目**，保持域名绑定不变。
2. 每次更新内容后，对同一个项目重新上传最新的 `index.html` + `assets/`，或推送新代码到绑定的 Git 仓库触发重新构建。
3. 更新完成后，原网址 URL 不变，内容即更新。建议先在本地用 Live Server 预览确认，再上传。

---

## Git 与 GitHub 版本管理

本文件夹已初始化本地 Git 仓库（`git init` 已在项目生成时完成），并附带 `dsh` 生成的 `.gitignore`，排除系统与编辑器垃圾文件。**本次只做本地初始化，不会擅自创建远程仓库、上传代码或删除已有仓库。**

### 用 GitHub Desktop 添加本地仓库、第一次 Commit 并 Push

1. 安装并打开 **GitHub Desktop**，登录你的 GitHub 账号。
2. 菜单 **File → Add local repository…**，选中 `D:\Birthday-Memory-V2` 文件夹，按提示添加到 GitHub Desktop。
3. 左侧会显示改动文件。在界面左下角“Summary”输入备注，例如 `V2.0 initial`，点击 **Commit to main**。
4. 如果你还没创建远程仓库：点击右上角 **Publish repository**，按提示新建一个 GitHub 私有仓库（建议 **Private**），完成首次 Push。
5. 之后每次修改：改完代码 → 在 GitHub Desktop 里看到改动 → 填 Summary → Commit → 顶部点 **Push origin**。

### 用版本号标记里程碑

在 GitHub Desktop 的顶部菜单 **Repository → 新建标签（New Tag）**，命名如：

- `V2.0`（首次完成）
- `V2.1`（添加真实照片）
- `V2.2`（替换生日信 / 音乐）

配合 Commit 记录即可清晰管理各版本。也可以每次提交时把说明写成 `V2.1: 替换用户照片` 这类文字。

> 提示：**不要把包含个人隐私（姓名、电话、住址、真实照片、账户信息等）的内容推送到公开仓库**。建议用私有仓库，或者只上传不带真实照片的“骨架”版本。

---

祝你（和你那位重要的人）生日快乐。🎈
