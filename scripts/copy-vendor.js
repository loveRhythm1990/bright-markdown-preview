const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const from = path.join(root, "node_modules/mermaid/dist/mermaid.min.js");
const to = path.join(root, "media/mermaid.min.js");

if (!fs.existsSync(from)) {
  console.error("missing node_modules/mermaid — run npm install first");
  process.exit(1);
}

fs.mkdirSync(path.dirname(to), { recursive: true });
fs.copyFileSync(from, to);
console.log("copied media/mermaid.min.js");
