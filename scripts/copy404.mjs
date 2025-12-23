import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const distDir = resolve(__dirname, "..", "dist");
const from = resolve(distDir, "index.html");
const to = resolve(distDir, "404.html");

copyFileSync(from, to);
console.log("✅ Copied index.html to 404.html");
