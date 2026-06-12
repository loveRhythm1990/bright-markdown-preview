/** Minimal Mermaid 11 fixes — verified with mermaid-cli against project diagram. */
export function preprocessMermaidSource(code: string): string {
  code = code.replace(/\[([^()\[\]"][^\[\]"]*)\]/g, (_match, label: string) => {
    if (/[@/]/.test(label)) {
      return `["${label.replace(/"/g, "'")}"]`;
    }
    return `[${label}]`;
  });
  code = code.replace(
    /^(\s*subgraph\s+\S+\s+\[)([^\]]+)(\])/gm,
    (_match, prefix: string, title: string, suffix: string) =>
      `${prefix}${title.replace(/[\u2014\u2013]/g, "-")}${suffix}`,
  );
  return code;
}

export function renderMermaidFence(content: string): string {
  const processed = preprocessMermaidSource(content);
  const escaped = processed
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return `<div class="mermaid">${escaped}</div>\n`;
}

export function installMermaidFence(mdit: {
  renderer: {
    rules: {
      fence?: (
        tokens: Array<{ info?: string; content: string }>,
        idx: number,
        options: unknown,
        env: unknown,
        self: unknown,
      ) => string;
    };
  };
}): void {
  const defaultFence =
    mdit.renderer.rules.fence ??
    function (
      tokens: unknown[],
      idx: number,
      options: unknown,
      _env: unknown,
      self: { renderToken: (t: unknown[], i: number, o: unknown) => string },
    ) {
      return self.renderToken(tokens, idx, options);
    };

  mdit.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const info = (token.info ?? "").trim().split(/\s+/)[0].toLowerCase();
    if (info === "mermaid") {
      return renderMermaidFence(token.content);
    }
    return defaultFence(tokens, idx, options, env, self);
  };
}
