#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sourceRoot = path.resolve(__dirname, "..");
const targetRoot = process.cwd();

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });

  for (const item of fs.readdirSync(src)) {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDir(
  path.join(sourceRoot, ".agent-skills"),
  path.join(targetRoot, ".agent-skills")
);

const agentsSrc = path.join(sourceRoot, "AGENTS.md");
const agentsDest = path.join(targetRoot, "AGENTS.md");

if (!fs.existsSync(agentsDest)) {
  fs.copyFileSync(agentsSrc, agentsDest);
}

console.log("Installed dotnet-clean-concise skill.");
