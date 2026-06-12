(function () {
  "use strict";

  /**
   * Mermaid 11 breaks on @ and / in unquoted [labels], and on em-dash in subgraph titles.
   * Verified via mermaid-cli: raw diagram FAILS, minimal preprocess PASSES.
   */
  function preprocessMermaidSource(code) {
    code = code.replace(/\[([^()\[\]"][^\[\]"]*)\]/g, function (_m, label) {
      if (/[@/]/.test(label)) {
        return '["' + label.replace(/"/g, "'") + '"]';
      }
      return "[" + label + "]";
    });
    code = code.replace(
      /^(\s*subgraph\s+\S+\s+\[)([^\]]+)(\])/gm,
      function (_m, prefix, title, suffix) {
        return prefix + title.replace(/[\u2014\u2013]/g, "-") + suffix;
      },
    );
    return code;
  }

  function promoteCodeBlocksToMermaid() {
    var blocks = document.querySelectorAll(
      "pre > code.language-mermaid, pre > code[class*='mermaid']",
    );
    blocks.forEach(function (code) {
      var pre = code.parentElement;
      if (!pre || pre.getAttribute("data-bright-promoted")) {
        return;
      }
      var div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = preprocessMermaidSource(code.textContent || "");
      pre.parentNode.replaceChild(div, pre);
    });
  }

  function showError(node, err) {
    var msg = err && err.message ? err.message : String(err);
    var box = document.createElement("pre");
    box.className = "mermaid-error";
    box.textContent = "Mermaid 渲染失败：\n" + msg;
    node.parentNode.insertBefore(box, node.nextSibling);
  }

  function renderAll() {
    if (typeof mermaid === "undefined") {
      console.error(
        "[bright-markdown-preview] mermaid.min.js not loaded",
      );
      return;
    }

    promoteCodeBlocksToMermaid();

    var nodes = document.querySelectorAll(
      ".mermaid:not([data-processed])",
    );
    if (!nodes.length) {
      return;
    }

    nodes.forEach(function (node) {
      if (!node.getAttribute("data-bright-preprocessed")) {
        node.textContent = preprocessMermaidSource(node.textContent || "");
        node.setAttribute("data-bright-preprocessed", "1");
      }
    });

    mermaid.initialize({
      startOnLoad: false,
      theme: "default",
      securityLevel: "loose",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
      flowchart: { htmlLabels: true, useMaxWidth: true },
    });

    mermaid.run({ nodes: nodes, suppressErrors: true }).catch(function (err) {
      console.error("[bright-markdown-preview] mermaid render error:", err);
      nodes.forEach(function (node) {
        showError(node, err);
      });
    });
  }

  function scheduleRender() {
    promoteCodeBlocksToMermaid();
    if (document.querySelector(".mermaid:not([data-processed])")) {
      renderAll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleRender);
  } else {
    scheduleRender();
  }

  var observer = new MutationObserver(scheduleRender);
  observer.observe(document.body, { childList: true, subtree: true });
})();
