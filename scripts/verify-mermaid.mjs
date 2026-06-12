import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.dirname(fileURLToPath(import.meta.url));
const media = path.join(root, "..", "media");

const raw = `flowchart TB
  subgraph cloud [Cloud Runtime — astra-server]
    SDK[@astra/sdk]
    HTTP[Axum HTTP/WS/SSE]
  end
  EDGE <-->|WebSocket /chat/turn| HTTP`;

const html = `<!DOCTYPE html><html><body>
<pre class="hljs"><code class="hljs language-mermaid">${raw}</code></pre>
</body></html>`;

const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://localhost/" });
const { window } = dom;
const { document } = window;

window.mermaid = {
  initialize() {},
  run({ nodes }) {
    for (const node of nodes) {
      const text = node.textContent || "";
      if (text.includes("@astra/sdk]") && !text.includes('["@astra/sdk"]')) {
        throw new Error("preprocess did not quote @ label");
      }
      if (text.includes("—")) {
        throw new Error("preprocess did not fix em-dash");
      }
      node.setAttribute("data-processed", "true");
      node.innerHTML = "<svg data-testid='ok'></svg>";
    }
    return Promise.resolve();
  },
};

vm.runInContext(fs.readFileSync(path.join(media, "mermaid-preview.js"), "utf8"), window);
await new Promise((r) => setTimeout(r, 100));

const ok = document.querySelector("svg[data-testid='ok']");
if (!ok) {
  console.error("FAIL");
  process.exit(1);
}
console.log("PASS: promote + preprocess + render");
