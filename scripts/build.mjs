import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const templatePath = path.join(root, "src", "index.template.html");
const outputPath = path.join(root, "index.html");

let html = fs.readFileSync(templatePath, "utf8");

const sections = [
  ["app-config", path.join(root, "src", "app-config.js")],
  ["commercial-model", path.join(root, "src", "commercial-model.js")]
];

for (const [name, sourcePath] of sections) {
  const source = fs.readFileSync(sourcePath, "utf8").trim();
  const pattern = new RegExp(`(\\s*// <build:${name}>)[\\s\\S]*?(// </build:${name}>)`);
  if (!pattern.test(html)) throw new Error(`模板缺少构建标记：${name}`);
  html = html.replace(pattern, `$1\n${source}\n    $2`);
}

fs.writeFileSync(outputPath, html);
console.log(`已生成 ${outputPath}`);
