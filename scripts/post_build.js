import fs from "node:fs";
import path from "node:path";

const src = path.resolve("index.html");
const dest = path.resolve("dist/client/index.html");

if (fs.existsSync(src)) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log("Successfully copied index.html -> dist/client/index.html");
}
