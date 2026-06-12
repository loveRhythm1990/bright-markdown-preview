# Bright Markdown Preview / 明亮 Markdown 预览

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-1.85%2B-blue)](https://code.visualstudio.com/)
[![Cursor](https://img.shields.io/badge/Cursor-compatible-green)](https://cursor.com/)

明亮、高对比度的 **VS Code / Cursor 原生 Markdown 预览**增强扩展：注入清爽白底样式，并内置 **Mermaid** 流程图渲染。

专为 AI 时代大量阅读 Markdown 的场景设计——项目文档、架构说明、Agent 输出、PR 描述，都值得用更舒服的眼睛去读。

**作者**: [loveRhythm1990](https://github.com/loveRhythm1990)

[English](#english) · [中文](#中文) · [Install](#install)

---

## Features

- **Native preview** — uses built-in `Open Preview`, fast and stable
- **Bright theme** — crisp white background, high-contrast text (via `markdown.previewStyles`)
- **Mermaid built-in** — ` ```mermaid ` blocks render as diagrams (Mermaid 11 compatible)
- **No custom Webview** — lightweight (~900 KB VSIX), no preview hijacking

---

## Install

### From GitHub Releases (recommended)

1. Open [Releases](https://github.com/loveRhythm1990/bright-markdown-preview/releases)
2. Download the latest `bright-markdown-preview-*.vsix`
3. `Cmd+Shift+P` → **Extensions: Install from VSIX…**
4. Reload / restart Cursor or VS Code

### From source

```bash
git clone https://github.com/loveRhythm1990/bright-markdown-preview.git
cd bright-markdown-preview
npm install
npm run package
```

Install the generated `.vsix` as above.

---

## Usage

Open any `.md` file, then:

| Action | Shortcut (macOS) |
|--------|------------------|
| Open Preview | Right-click → **Open Preview**, or `Cmd+Shift+V` |
| Side-by-side | `Cmd+K V` |

### Mermaid example

````markdown
```mermaid
flowchart LR
  A[Write Markdown] --> B[Open Preview]
  B --> C[Bright theme + Mermaid]
```
````

### Important: do NOT set `markdown.styles` manually

If you previously added this to `settings.json`, **remove it**:

```json
// ❌ Remove — causes "Could not load markdown.styles" when a workspace is open
"markdown.styles": ["markdown-preview.css"]
```

Bright styling is injected automatically by this extension.

---

## Settings

```json
{
  "brightMarkdownPreview.fontSize": 15,
  "brightMarkdownPreview.lineHeight": 1.7
}
```

| Setting | Default | Description |
|---------|---------|-------------|
| `fontSize` | `15` | Preview body font size (px) |
| `lineHeight` | `1.7` | Line height multiplier |

---

## Development

```bash
npm install
npm run build      # copy mermaid.min.js + compile extension
npm run watch      # watch mode
npm run package    # build .vsix
npm run release    # package + copy to ~/Documents/
```

Verify Mermaid pipeline:

```bash
node scripts/verify-mermaid.mjs
```

Press `F5` in VS Code/Cursor to launch Extension Development Host.

---

## How it works

```
Markdown file
    ↓
VS Code / Cursor native Open Preview
    ↓
extendMarkdownIt  →  <div class="mermaid"> (server-side, when supported)
mermaid-preview.js →  promotes <pre><code class="language-mermaid"> (client-side fallback)
    ↓
mermaid.min.js → mermaid.run() → SVG diagram
    ↓
markdown-preview.css → bright white theme
```

---

## License

[MIT](LICENSE) © [loveRhythm1990](https://github.com/loveRhythm1990)

---

## 中文

### 功能

- **原生预览**：右键 **Open Preview** 或 `Cmd+Shift+V`，不劫持、不卡顿
- **明亮主题**：白底黑字，高对比度，告别灰蒙蒙
- **内置 Mermaid**：架构图、流程图直接渲染（兼容 Mermaid 11）
- **轻量**：无自定义 Webview，安装包约 900 KB

### 安装

从 [Releases](https://github.com/loveRhythm1990/bright-markdown-preview/releases) 下载 `.vsix` → **从 VSIX 安装** → 重启 Cursor。

### 注意

请勿在 `settings.json` 里手动配置 `markdown.styles`，否则打开工作区时可能报 `Could not load 'markdown.styles'`。明亮样式由本扩展自动注入。

### 开发

```bash
git clone https://github.com/loveRhythm1990/bright-markdown-preview.git
cd bright-markdown-preview
npm install && npm run package
```

---

<p align="center"><sub>Made with ☀️ for comfortable Markdown reading in the AI era.</sub></p>
