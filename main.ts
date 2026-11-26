// Entry program for the post-x-promote bounty (Node 22, built-ins only).
// The entry itself is the X post named in POST.json; this program's single
// job is to place a copy of POST.json where the grader looks for it:
// the output directory (MAKEFUN_OUTPUT_DIR, or /output in the sandbox).

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SOURCE_NAME = "POST.json";
const FALLBACK_OUTPUT_DIR = "/output";

function repoDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? ".";
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? FALLBACK_OUTPUT_DIR;
}

function handInPostFile(): void {
  const from = join(repoDir(), SOURCE_NAME);
  const targetDir = outputDir();
  if (!existsSync(from)) {
    console.error(`missing ${SOURCE_NAME} in ${repoDir()}`);
    process.exit(1);
  }
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(from, join(targetDir, SOURCE_NAME));
}

handInPostFile();
