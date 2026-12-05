# Kami Reader

> 一款拥有暖米纸质感、适合长时间阅读与写作的 Obsidian 主题（`0.4.0`）。
> 设计语言衍生自 [tw93/kami](https://github.com/tw93/kami)（非官方第三方适配）。

[English](./README.md) | 简体中文

[![Obsidian Theme](https://img.shields.io/badge/Obsidian-Theme%20Gallery-purple)](https://community.obsidian.md/themes/kami-reader)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Kami Reader 将 [Kami](https://kami.tw93.fun/index-zh.html) 沉静的纸张排版带入 Obsidian：暖米纸阅读面、克制的油墨蓝点缀、保留书卷气的衬线/楷体标题搭配中英文统一的无衬线长文正文、收敛连续的双平面工作区外壳，并提供单笔记 `cssclasses` 视图开关与移动端适配。

> 💡 **可选搭配插件**：如需跨阅读与实时预览的沉浸阅读舞台（Reading Stage）、当前窗格 Focus Mode、单文档白纸预览与更精准的大纲同步，可选装 [Kami Reader Companion 0.5.0](https://github.com/KKenny0/kami-reader-companion)（本主题完全可独立运行，不强依赖插件）。

> 2026-12-05：维护者已在 macOS 桌面端 Obsidian（及 `emulateMobile` 手机视口）实机验收通过。**Windows、Linux 及物理 iOS/Android 设备尚未完成实机验收。**

---

## 设计原则

- **双平面工作区层级**：正文主纸面（`#F6F4EC` / `#1B1A18`）与连续外壳壳层（标题栏、Ribbon、标签条、左右侧栏、左下角库切换栏、状态栏统一为 `#ECE9DF` / `#141311`）形成柔和的层次差；Callout、嵌入块、卡片、代码块与浮层则落在独立的抬升表面（`--kami-surface-elevated`：`#FAF9F4` / `#242320`）。
- **中英文统一无衬线正文**：默认正文采用 Inter / SF Pro / 思源黑体 / 苹方 / 微软雅黑统一无衬线栈，配合 `1.7` 行距与 `680px` 栏宽，消除行内中英文跳变；`h1`–`h6` 与 `.inline-title` 保留 Charter / 仓耳今楷 / 霞鹜文楷的标题书卷感。
- **克制且高对比的强调系统**：浅色使用油墨蓝（`#1B365D`），深色提亮为通过 WCAG AA 校验的晨雾蓝（`#6B9CC7`），搭配无边框实色标签胶囊（`#E3EBF3` / `#212E3B`）与暗色图片自动柔光（`brightness(0.88) contrast(1.04)`，悬停恢复原色）。
- **真实 600 加粗校准**：浅色与深色模式均默认使用 `600` 字重，修复 Charter 标题与中英文混排在 500 字重下的权重坍塌。

| 语义角色 | 浅色 (Light) | 深色 (Dark) | 用途说明 |
|---|---|---|---|
| 主纸面 (`--background-primary`) | `#F6F4EC` | `#1B1A18` | 阅读与实时预览画布 |
| 抬升表面 (`--kami-surface-elevated`) | `#FAF9F4` | `#242320` | Callout、卡片、嵌入、浮层与代码块 |
| 外壳壳层 (`--background-secondary`) | `#ECE9DF` | `#141311` | 标题栏、Ribbon、标签条、侧栏与状态栏 |
| 边框与分隔线 | `#E0DCD0` | `#32302B` | 低存在感细分隔 |
| 正文文字 (`--text-normal`) | `#282724` | `#DBD6C6` | 主阅读正文 |
| 强调色 (`--text-accent`) | `#1B365D` | `#6B9CC7` | 标题标线、链接、选区与主按钮 |
| 橄榄灰 (`--text-olive`) | `#525048` | `#B3AD9E` | 引用块与图注 |
| 荧光高亮 (`==mark==`) | `#f3e3a8` | `#5a4a1f` | 文本高亮标记 |
| 标签胶囊 (`--tag-background` / `--tag-color`) | `#E3EBF3` / `#1B365D` | `#212E3B` / `#8AB7DF` | 无边框实色胶囊 |

---

## 截图预览

以下为 `0.4.0` 在 macOS 桌面端使用合成示例库的实机截图（未启用 Companion）：

| 阅读与布局 | 交互与细节 |
|---|---|
| **浅色阅读**<br>![浅色阅读](./output/playwright/showcase-0.4.0/light-reading.png) | **深色阅读**<br>![深色阅读](./output/playwright/showcase-0.4.0/dark-reading.png) |
| **Live Preview 编辑**<br>![Live Preview 编辑](./output/playwright/showcase-0.4.0/light-editing.png) | **Callout 与表格**<br>![Callout 与表格](./output/playwright/showcase-0.4.0/callouts-and-table.png) |

> 资产哈希与测试说明见 [截图记录](./output/playwright/showcase-0.4.0/README.md)。不替代 Windows 验收。

---

## 单笔记视图开关（`cssclasses`）

在笔记 YAML 属性的 `cssclasses` 中按需组合以下类名：

- **`kami-wide`**：将该笔记阅读与实时预览最大行宽从 `680px` 放宽至 `1040px`，适合宽表格与双栏比对。
- **`kami-serif`**：将该笔记正文局部切换为 `--font-heading-theme`（Charter / 楷体 / 衬线），并将行距放宽至 `1.78`。
- **`kami-paper`**：即使处于深色主题，也将该篇笔记锁定为 `#ffffff` 纯白纸面、`#F6F4EC` 块表面、正常混合模式的 Callout、可读深字 Properties 胶囊与无滤镜原色图片。
- **`kami-cards`**：在阅读视图将顶层 Markdown 表格（及 `table.dataview`）转为自适应卡片网格，手机视口下自动折回 `1fr` 单列。

---

## 自定义设置 (Style Settings)

主题在 `theme.css` 头部内嵌 `@settings` YAML 并同步输出至根目录 `data-theme.json`，共暴露 7 个高杠杆控制项。

安装社区插件 [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) 后，在 **设置 → Style Settings → Kami Reader** 中可调整：

- **正文字体**：仅覆盖正文，不影响标题（偏爱全衬线正文可填写 `"Charter", "Source Han Serif SC", serif`）。
- **正文行距**：默认 `1.7`，范围 `1.35–1.95`（实时预览修改后切一次 `Cmd/Ctrl + E` 刷新）。
- **笔记最大宽度**：默认 `680px`。
- **加粗强调强度**：可选 `500`、`600` 或 `700`（默认 `600`）。
- **强调色**：支持分别设置浅色（`#1B365D`）与深色（`#6B9CC7`）。
- **强调色文字**：支持分别设置浅色（`#FAF9F4`）与深色（`#141311`）。
- **主背景色**：微调浅色（`#F6F4EC`）与深色（`#1B1A18`）纸面质感。

---

## 字体搭配

```css
--font-text-theme: "Inter", -apple-system, BlinkMacSystemFont,
                   "SF Pro Text", "Source Han Sans SC", "Noto Sans CJK SC",
                   "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
                   sans-serif;

--font-heading-theme: "Charter", "Georgia",
                      "TsangerJinKai02",
                      "LXGW WenKai Screen", "LXGW WenKai",
                      "Source Han Serif SC", "Noto Serif CJK SC",
                      "Songti SC", "STSong", "SimSun", serif;
```

正文直接利用系统自带的现代无衬线字体，开箱即读；如需增强标题手写感与代码字形，可选装 [LXGW WenKai Screen](https://github.com/lxgw/LxgwWenKai-Screen/releases) 与 [JetBrains Mono](https://www.jetbrains.com/lp/mono/)。

---

## 安装

### 方式一：官方主题市场安装（推荐）

1. 打开 Obsidian **设置 → 外观 → 主题 → 管理**。
2. 搜索 `Kami Reader` 并点击 **安装并启用**。
3. *(可选)* 安装 [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) 微调排版与配色。

### 方式二：手动安装或本地开发调试

<details>
<summary>展开查看手动安装与 macOS Sequoia 本地调试说明</summary>

将 `manifest.json`、`theme.css` 与 `data-theme.json` 复制到知识库的 `.obsidian/themes/Kami Reader/` 目录即可。

> **关于 macOS Sequoia 本地调试：**
> Mac App Store 版 Obsidian 处于沙盒环境，终端 `cp` 写入文件带有的 `com.apple.provenance` 标记会导致本地主题目录被静默跳过（官方市场安装不受影响）。
>
> 本地改 `theme.css` 调试时可使用控制台 Snippet 注入：
> 1. 将 **设置 → 外观 → 主题** 切回 **Default**；
> 2. 运行 `./sync.sh` 生成 `inject-kami-snippet.js`；
> 3. 在 Obsidian 控制台（`Cmd+Option+I`）粘贴 `inject-kami-snippet.js` 全文并回车；
> 4. 在 **设置 → 外观 → CSS 代码片段** 中启用 `kami`（每次重新注入后关开一次生效）。

</details>

---

## 覆盖范围

- ✅ 浅色（`#F6F4EC`）与深色（`#1B1A18`）双平面色彩与对比度体系
- ✅ 阅读视图与实时预览一致细节：对齐标题阶梯、Booktabs 无竖线表格（`.cm-table-widget` + 阅读表格）、紧致 `.hover-popover` 浮层、暖色 `.mermaid` 图表、暗色图片柔光、柔化缩进导轨、脚注附录、`<kbd>` 按键、无边框 Properties 台账、原生复选框及嵌套子任务可读性
- ✅ 单笔记 `cssclasses`：`kami-wide`、`kami-serif`、`kami-paper`、`kami-cards`
- ✅ 全局工作区外壳：标题栏、左右侧栏、Ribbon、标签条、Vault 切换栏、状态栏、弹窗、菜单与设置面板
- ✅ 移动端与平板端适配（`body.is-mobile`、`body.is-phone`、`body.is-tablet`）：`40px` 触控靶面、页边距、标题比例及手机端单列卡片
- ✅ 打印 / PDF 导出：浅色与深色环境下均输出 `#ffffff` 白纸，保留 `#F6F4EC` 卡片/代码/Callout 层级
- ✅ 遵循系统 `prefers-reduced-motion` 并通过 Obsidian Theme Gallery 静态规范（无 `!important`、无 `:has()`、无自定义滚动条冲突属性）

---

## 致谢与许可

- **视觉风格与设计 Token**：[tw93/kami](https://github.com/tw93/kami)（MIT 许可），本项目为非官方第三方衍生适配。
- **开源许可证**：[MIT License](./LICENSE)。
- **字体**：Charter (OFL), LXGW WenKai (OFL), JetBrains Mono (OFL), Inter (OFL)。
