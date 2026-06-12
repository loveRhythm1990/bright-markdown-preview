# Changelog

All notable changes to this project will be documented in this file.

## [0.5.3] - 2026-06-11

### Fixed

- 用 mermaid-cli 实测：`project-overview.zh.md` 原图在 Mermaid 11 下因 `SDK[@astra/sdk]` 等语法**解析失败**；加入经 CLI 验证的最小预处理（`@`/`/` 标签加引号、subgraph 破折号归一化）
- 渲染失败时在预览页显示 `mermaid-error`，不再静默留空

## [0.5.2] - 2026-06-11

### Fixed

- **Mermaid 不渲染**：`mermaid-preview.js` 在预览页 DOM 中自动把 `pre > code.language-mermaid` 转为 `.mermaid` 再渲染（不依赖 Cursor 是否调用 `extendMarkdownIt`）
- **markdown.styles 报错**：合并用户自定义黑字 CSS 到扩展 `markdown.previewStyles`；请从 `settings.json` 删除 `markdown.styles`（相对路径在工作区打开时会解析到项目根目录，导致找不到文件）

## [0.5.1] - 2026-06-11

### Fixed

- 恢复原生预览 Mermaid 渲染：`markdown.markdownItPlugins` + `markdown.previewScripts`
- 修复 0.5.0 中 Mermaid 代码块只显示为灰色代码、不画图的问题
- 仍保持轻量架构：无自定义 Webview，不做语法预处理

## [0.5.0] - 2026-06-11

### Changed (架构重写)

- **彻底放弃自定义 Webview 预览**：不再自己渲染 Markdown / Mermaid
- 扩展仅通过 `markdown.previewStyles` 为**原生预览**注入明亮 CSS
- Mermaid 100% 交给编辑器内置「Markdown Preview Mermaid Support」
- 移除 1.9MB 打包体积、`onStartupFinished` 启动加载、右键/标题栏劫持菜单
- 修复 `markdown.showPreview` 被覆盖为空操作的严重 bug

### Removed

- 自定义 Webview、Custom Editor、快捷键覆盖、Mermaid 预处理逻辑
- `markdown-it` / `highlight.js` / `mermaid` 运行时依赖

## [0.4.1] - 2026-06-11

### Fixed

- **Mermaid 渲染失败根因**：默认不再劫持 `Cmd+Shift+V` 和内置预览命令，改走 VS Code/Cursor 原生预览（内置 Mermaid 扩展已验证可正确渲染复杂图表）
- 自定义明亮 Webview 移除错误的 Mermaid 语法预处理，与原生预览保持一致（仅 HTML 实体转义）
- `securityLevel` 改为 `loose`，与原生预览一致

### Changed

- `brightMarkdownPreview.takeoverBuiltinPreview` 默认值改为 `false`
- 移除快捷键覆盖，恢复原生 `Cmd+Shift+V` / `Cmd+K V`
- 原生预览注入完整明亮主题 CSS（白底、高对比度）
- 不再注入重复的 Mermaid JS，避免与内置 Mermaid 扩展冲突

## [0.4.0] - 2026-06-11

### Added

- Open-source release on GitHub
- Bilingual README (English + 中文)
- MIT License
- Take over built-in **Preview** tab (inline custom editor)
- Built-in Mermaid diagram rendering
- Bright light / dark themes
- Auto-refresh on save
- Local relative image support

### Changed

- Default body font size: 15px
- Heading sizes tuned one step smaller for comfortable reading

## [0.3.1] - 2026-06-11

- Reduced font sizes for body and headings

## [0.3.0] - 2026-06-11

- Hijack built-in `markdown.showPreview` commands
- Inline preview via custom editor

## [0.2.0] - 2026-06-11

- Fixed VSIX packaging (bundle dependencies)
- Renamed from astra-markdown-preview to bright-markdown-preview

## [0.1.0] - 2026-06-11

- Initial private version
