import { installMermaidFence } from "./mermaidFence";

export function activate(): void {}

export function deactivate(): void {}

export function extendMarkdownIt(md: unknown): unknown {
  installMermaidFence(md as Parameters<typeof installMermaidFence>[0]);
  return md;
}
