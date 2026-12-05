# Kami Reader

> A warm parchment, long-form reading theme for Obsidian (`0.4.0`).
> Adapted from the [tw93/kami](https://github.com/tw93/kami) print design system (unofficial).

[English](./README.md) | [简体中文](./README.zh-CN.md)

[![Obsidian Theme](https://img.shields.io/badge/Obsidian-Theme%20Gallery-purple)](https://community.obsidian.md/themes/kami-reader)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Kami Reader brings the calm typographic craft of [Kami](https://kami.tw93.fun/index-zh.html) into Obsidian: warm parchment paper, restrained ink-blue accents, literary serif headings paired with unified CJK + Latin sans-serif body prose, a subtle two-plane workspace shell, per-note `cssclasses` switches, and mobile/tablet ergonomics.

> 💡 **Optional companion**: For Reading & Live Preview Stage, active-pane Focus Mode, transient White Page Preview, and tighter Outline synchronization, optionally install [Kami Reader Companion 0.5.0](https://github.com/KKenny0/kami-reader-companion) (Kami Reader works completely on its own without it).

> Maintainer validated on macOS desktop Obsidian (plus `emulateMobile` phone viewport) on 2026-12-05. **Windows, Linux, and physical iOS/Android devices are not validated for this release.**

---

## Design Principles

- **Two-Plane Surface Hierarchy**: Primary reading paper (`#F6F4EC` / `#1B1A18`) separates gently from a single continuous chrome shell (`#ECE9DF` / `#141311` across titlebar, ribbon, tabs, sidebars, vault profile, and status bar), while callouts, embeds, cards, code blocks, and popovers rest on a dedicated elevated surface (`--kami-surface-elevated`: `#FAF9F4` / `#242320`).
- **Unified CJK + Latin Long-Form Rhythm**: Body prose defaults to a crisp sans-serif stack at `1.7` line-height and `680px` width without mixed-script font jumps, while `h1`–`h6` and `.inline-title` preserve editorial serif/kaiti warmth.
- **Accessible Single-Accent Restraint**: Light mode uses Ink Blue (`#1B365D`) and Dark mode uses WCAG AA Mist Blue (`#6B9CC7`) paired with solid borderless tag pills (`#E3EBF3` / `#212E3B`) and gentle dark-mode image dimming (`brightness(0.88) contrast(1.04)`, full brightness on hover).
- **Calibrated Emphasis Weight**: Defaults to real `600` weight in both Light and Dark modes to prevent 500-weight collapse in Charter headings and mixed CJK prose.

| Token | Light | Dark | Role |
|---|---|---|---|
| Parchment / Warm Charcoal | `#F6F4EC` | `#1B1A18` | Primary note paper (`--background-primary`) |
| Elevated Ivory / Dark Elevated | `#FAF9F4` | `#242320` | Callouts, cards, embeds, popovers (`--kami-surface-elevated`) |
| Shell Parchment / Obsidian Shell | `#ECE9DF` | `#141311` | Titlebar, ribbon, tab strip, sidebars, status bar |
| Warm Sand / Charcoal Border | `#E0DCD0` | `#32302B` | Hairline borders and dividers |
| Deep Ink / Warm Ivory | `#282724` | `#DBD6C6` | Primary body text |
| Ink Blue / Mist Blue | `#1B365D` | `#6B9CC7` | Headings rule, links, selection, primary actions |
| Olive | `#525048` | `#B3AD9E` | Blockquotes and captions |
| Warm Highlight | `#f3e3a8` | `#5a4a1f` | `==mark==` highlight |
| Tag Tint (solid) | `#E3EBF3` / `#1B365D` | `#212E3B` / `#8AB7DF` | Tag background / text |

---

## Screenshots

Current captures from version `0.4.0` using synthetic example notes (without Companion):

| Reading and layout | Interaction and detail |
|---|---|
| **Light reading**<br>![Light reading](./output/playwright/showcase-0.4.0/light-reading.png) | **Dark reading**<br>![Dark reading](./output/playwright/showcase-0.4.0/dark-reading.png) |
| **Live Preview editing**<br>![Live Preview editing](./output/playwright/showcase-0.4.0/light-editing.png) | **Callouts and tables**<br>![Callouts and tables](./output/playwright/showcase-0.4.0/callouts-and-table.png) |

> See [Capture record](./output/playwright/showcase-0.4.0/README.md) for asset hashes and scope. These macOS examples do not establish Windows acceptance.

---

## Per-Note Modes (`cssclasses`)

Add any of these classes to a note's YAML `cssclasses` property:

- **`kami-wide`**: Expands note width from `680px` to `1040px` in Reading View and Live Preview for wide comparison tables.
- **`kami-serif`**: Switches that note's body text to `--font-heading-theme` (Charter / kaiti / serif) with `1.78` line-height for slow literary reading.
- **`kami-paper`**: Locks the active note to white `#ffffff` paper with warm-cream callout/code blocks (`#F6F4EC`), normal callout blending, readable Property pills, and unfiltered images (`filter: none`) even in Dark mode.
- **`kami-cards`**: Transforms top-level Reading View tables (and `table.dataview`) into a responsive card grid (automatically collapsing to a single `1fr` column on phones).

---

## Style Settings

To keep the visual system coherent, the schema exposes 7 high-leverage variables (synced between inline `@settings` YAML in `theme.css` and `data-theme.json`).

Install the [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) community plugin, then open **Settings → Style Settings → Kami Reader**:

- **Body font family**: Overrides body copy only (headings keep `--font-heading-theme`; enter `"Charter", "Source Han Serif SC", serif` for classic serif prose).
- **Body line-height**: `1.7` default, range `1.35–1.95` (toggle `Cmd/Ctrl + E` in Live Preview to refresh).
- **Note max width**: `680px` default.
- **Bold emphasis strength**: Choose `500`, `600`, or `700` (defaults to `600`).
- **Accent color**: Independent Light (`#1B365D`) / Dark (`#6B9CC7`) controls.
- **Text on accent**: Independent Light (`#FAF9F4`) / Dark (`#141311`) controls.
- **Primary background**: Fine-tune paper warmth (Light `#F6F4EC` / Dark `#1B1A18`).

---

## Typography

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

- **Unified CJK + Latin Sans (`--font-text-theme`)**: Clean cross-platform body prose without needing external fonts.
- **Charter + TsangerJinKai02 / LXGW WenKai Screen (`--font-heading-theme`)**: Preserves editorial warmth on headings, inline titles, and `kami-serif` notes.
- **JetBrains Mono**: Code blocks and inline code (with system fallbacks).
- **Inter**: Workspace UI and navigation.

> 💡 **Font installation**: Optional — install [LXGW WenKai Screen](https://github.com/lxgw/LxgwWenKai-Screen/releases) or [JetBrains Mono](https://www.jetbrains.com/lp/mono/) if desired; body prose works out of the box with OS fonts.

---

## Installation

### Method 1: Obsidian Theme Gallery (recommended)

1. Open Obsidian **Settings → Appearance → Themes → Manage**.
2. Search for `Kami Reader`.
3. Click **Install and use**.
4. *(Optional)* Install [Style Settings](https://obsidian.md/plugins?id=obsidian-style-settings) to customize font, line-height, width, and accents.

### Method 2: Manual Install or Local Development

<details>
<summary>Expand manual install and macOS Sequoia snippet-dev instructions</summary>

Copy `manifest.json`, `theme.css`, and `data-theme.json` into your vault's `.obsidian/themes/Kami Reader/` directory.

> **macOS Sequoia local development note:**
> Mac App Store Obsidian runs inside an App Sandbox that ignores files tagged with `com.apple.provenance` via terminal `cp`. End users installing from the Theme Gallery are unaffected.
>
> For local CSS iteration on sandboxed macOS:
> 1. Switch **Settings → Appearance → Themes** to **Default**.
> 2. Run `./sync.sh` to regenerate `inject-kami-snippet.js`.
> 3. Open Obsidian DevTools (`Cmd+Option+I` → Console), paste `inject-kami-snippet.js`, and press Enter.
> 4. Enable `kami` under **Settings → Appearance → CSS Snippets** (toggle off and on to reload after edits).

</details>

---

## Coverage

- ✅ Full Light (`#F6F4EC`) & Dark (`#1B1A18`) palettes across the two-plane hierarchy
- ✅ Reading View & Live Preview parity: aligned headings, Booktabs tables (`.cm-table-widget` + Reading tables), compact `.hover-popover` previews, warm `.mermaid` styling, framed images with dark-mode dimming, tuned indentation guides, footnotes, `<kbd>`, borderless Properties ledger, native checkbox styling, and nested task readability
- ✅ Per-note `cssclasses`: `kami-wide`, `kami-serif`, `kami-paper`, `kami-cards`
- ✅ Complete Workspace shell: titlebar, sidebars, ribbon, tabs, vault profile footer, status bar, modals, menus, command palette, quick switcher, and settings
- ✅ Mobile & Tablet adaptation (`body.is-mobile`, `body.is-phone`, `body.is-tablet`): `40px` touch targets, responsive margins, scaled mobile headings, and single-column `kami-cards`
- ✅ Print & PDF export: crisp `#ffffff` paper across Light and Dark app themes with `#F6F4EC` cards/code/callouts
- ✅ Reduced-motion support and Obsidian Theme Gallery lint compliance (zero `!important`, `:has()`, `scrollbar-width`, or `scrollbar-color`)

---

## Credits & License

- **Visual language & design tokens**: [tw93/kami](https://github.com/tw93/kami) (MIT). Unofficial third-party Obsidian adaptation.
- **License**: [MIT License](./LICENSE).
- **Fonts**: Charter (OFL), LXGW WenKai (OFL), JetBrains Mono (OFL), Inter (OFL).
