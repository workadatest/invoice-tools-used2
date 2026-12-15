// Copies the static demo page and the library into dist/ for deployment.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
cpSync("src", "dist/src", { recursive: true });
writeFileSync(
  "dist/build.json",
  JSON.stringify({ builtAt: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? "local" }, null, 2),
);
console.log("Built dist/");
