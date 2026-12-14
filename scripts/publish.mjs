// Copies the static export (out/) to site/, which nginx serves.
import { rmSync, cpSync, existsSync } from "node:fs";
if (!existsSync("out")) { console.error("out/ missing — run next build first"); process.exit(1); }
rmSync("site", { recursive: true, force: true });
cpSync("out", "site", { recursive: true });
console.log("✓ site/ updated");
