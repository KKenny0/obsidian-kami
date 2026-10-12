# Kami Reader

> 温润纸感、专注长文阅读的 Obsidian 主题。  
> 移植自 [tw93/kami](https://github.com/tw93/kami) 印刷排版系统（非官方移植）。

[English](./README.md) | 简体中文

[![Obsidian Theme](https://img.shields.io/badge/Obsidian-Theme%20Gallery-purple)](https://community.obsidian.md/themes/kami-reader)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Kami Reader 将 [tw93/kami](https://kami.tw93.fun/index-zh.html) 经典的印刷质感带入 Obsidian：暖米纸底色、克制的油墨蓝点缀、书卷气的衬线标题，搭配为屏幕长文阅读优化的正文字体，以及深度适配的全局工作区（侧栏、状态栏、浮层）。

> 💡 **可选搭配**：如需让新标签页与侧栏拥有更连贯的书卷阅读体验，可搭配安装可选插件 [Kami Reader Companion](https://github.com/KKenny0/kami-reader-companion)（本主题独立即可完整使用）。

---

## 视觉特点

- **纸墨质感**：中性灰均带有黄褐暖调（无冰冷蓝灰），长久注视更加护眼温和。
- **克制用色**：遵循原版 Kami 的“油墨蓝”单色克制原则，仅用于交互焦点与标题点缀，不堆砌装饰色彩。
- **舒适字重**：保留标题的书卷气，深色模式特意校准了加粗字重（600），确保暗光下阅读清晰不发虚。

| 色彩角色 | 浅色 | 深色 | 说明 |
|---|---|---|---|
| 主背景 (Parchment / Deep Dark) | `#f5f4ed` | `#141413` | 笔记正文底色 |
| 容器与卡片 (Ivory / Dark Ivory) | `#faf9f5` | `#1a1917` | Callout、卡片、浮层底色 |
| 界面外壳 (Shell Parchment) | `#f0eee4` | `#1d1c1a` | 侧栏、Ribbon、标签栏、状态栏 |
| 分割线 (Warm Sand) | `#e8e6dc` | `#353330` | 边框与微弱分割 |
| 正文字色 (Dark Surface / Warm Ivory) | `#30302e` | `#e8e3d2` | 正文文本 |
| 强调色 (Ink Blue / Ink Light) | `#1B365D` | `#2D5A8A` | 标题、链接、选区焦点 |
| 引用与注记 (Olive) | `#504e49` | `#b4b09e` | 引用块文字、辅助说明 |
| 标记高亮 (Warm Highlight) | `#f3e3a8` | `#5a4a1f` | `==高亮==` 文本底色 |
| 标签底色 (Tag Tint) | `#E4ECF5` | `#E4ECF5` | 标签实色背景 |

---

## 截图预览

以下为当前版本（0.3.1）的实机截图展示，使用合成示例笔记（未启用 Companion）：

| 阅读与布局 | 交互与细节 |
|---|---|
| **浅色阅读**<br>![浅色阅读](./output/playwright/showcase-0.3.1/light-reading.png) | **深色阅读**<br>![深色阅读](./output/playwright/showcase-0.3.1/dark-reading.png) |
| **Live Preview 编辑**<br>![Live Preview 编辑](./output/playwright/showcase-0.3.1/light-editing.png) | **Callout 与表格**<br>![Callout 与表格](./output/playwright/showcase-0.3.1/callouts-and-table.png) |

> 详情与测试记录见 [截图记录](./output/playwright/showcase-0.3.1/README.md)。

---

## 自定义设置 (Style Settings)

为了保持原版设计的整体性，主题没有堆砌繁琐的开关，仅开放了 6 个最常用配置。

安装社区插件 [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) 后，在 **设置 → Style Settings → Kami Reader** 中即可调整：

- **正文字体**：自定义正文字体（标题保留独立的衬线/楷体风格）。
- **正文行距**：默认 1.55，范围 1.3–1.9（实时预览修改后按一次 `Cmd/Ctrl + E` 刷新）。
- **笔记最大宽度**：默认 700px，提供最舒适的阅读行长。
- **加粗粗细**：可选 500、600 或 700（浅色默认 500，深色默认 600）。
- **强调色**：自定义油墨蓝的替换色（支持分别配置浅色与深色）。
- **主背景色**：微调纸张底色的冷暖倾向（支持分别配置浅色与深色）。

---

## 字体搭配

```css
--font-text-theme: "Charter", "Georgia",
                   "Source Han Sans SC", "Noto Sans CJK SC",
                   "PingFang SC", "Microsoft YaHei", sans-serif;

--font-heading-theme: "Charter", "Georgia",
                      "TsangerJinKai02",
                      "LXGW WenKai Screen", "LXGW WenKai",
                      "Source Han Serif SC", "Noto Serif CJK SC", serif;
```

- **Charter**：英文字体，macOS 自带，其他平台自动回退到 Georgia。
- **思源黑体 / 系统黑体**：中文正文字体，为长时间屏幕阅读挑选。
- **LXGW WenKai Screen（霞鹜文楷屏幕阅读版）**：中文标题字体，保留原版 Kami 的手写温度，而正文依然保持黑体的清爽。
- **JetBrains Mono**：代码字体。
- **Inter**：界面 UI 字体。

> 💡 **字体安装提示**：仅标题质感推荐手动安装 [LXGW WenKai Screen](https://github.com/lxgw/LxgwWenKai-Screen/releases)；正文会直接使用系统自带黑体，无需额外配置。

---

## 安装

### 方式一：官方主题市场安装（推荐）

1. 打开 Obsidian **设置 → 外观 → 主题**，点击 **管理 / 浏览**。
2. 搜索 `Kami Reader`。
3. 点击 **安装并启用**。
4. （可选）安装 [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) 插件自定义字体、行距与配色。

### 方式二：手动安装或本地开发调试

<details>
<summary>展开查看手动安装与 macOS Sequoia 本地调试说明</summary>

将仓库中的 `manifest.json` 与 `theme.css` 复制到知识库的 `.obsidian/themes/kami-reader/` 目录即可。

> **关于 macOS Sequoia 本地调试：**  
> Mac App Store 版 Obsidian 处于沙盒环境。macOS 15+ 会对终端通过 `cp` 拷贝的文件添加 `com.apple.provenance` 标记，导致本地调试时主题被静默忽略。  
> 
> 如果你在本地开发修改 `theme.css`，可以通过 CSS 代码片段方式热更新：
> 1. 运行 `./sync.sh` 生成 `inject-kami-snippet.js`；
> 2. 打开 Obsidian 控制台（`Cmd+Option+I`），粘贴并回车执行；
> 3. 在 **设置 → 外观 → CSS 代码片段** 中启用 `kami` 即可。
>
> *(注意：普通用户从官方主题市场安装完全不受此问题影响。)*

</details>

---

## 覆盖范围与近期改进

- ✅ 基础色彩系统（60+ CSS 变量，浅色与深色）
- ✅ 深色模式（Deep Dark `#141413` + Ink Light `#2D5A8A`）
- ✅ 阅读视图（Reading View）与实时预览（Live Preview）完整适配
- ✅ 自适应工作区：正文自适应面板宽度，窄面板优先保留阅读空间，宽表格和嵌套内容支持局部滚动
- ✅ 全局工作区外壳：标题栏、侧栏、Ribbon、标签页、状态栏、分隔线
- ✅ 核心交互组件：命令面板、快速切换、设置弹窗、右键菜单、折叠列表
- ✅ 打印与 PDF 导出：浅色与深色导出均采用白纸底色，同时保留卡片与引用的暖米纸层级
- ✅ 遵循系统的无障碍与减少动效（reduced-motion）偏好

> 💡 注：目前优先聚焦核心长文阅读与写作体验，第三方特定插件（如 Dataview、Excalidraw 等）的特化样式将在后续版本按需补充。

---

## 致谢与许可

- **视觉风格与设计 Token**：[tw93/kami](https://github.com/tw93/kami)（MIT 许可）。本项目为非官方衍生适配。
- **开源许可证**：[MIT License](./LICENSE)。
- **字体**：Charter (OFL), LXGW WenKai (OFL), JetBrains Mono (OFL), Inter (OFL)。
