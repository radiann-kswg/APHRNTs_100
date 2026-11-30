#!/usr/bin/env node
// ---------------------------------------------------------------------------
// build-muse-soul.mjs — Meta Muse 用の人格ファイル .muse/SOUL.md を生成する
//
// 使い方（リポジトリルートで実行）:
//   npm run build:muse-soul             # .muse/SOUL.md を再生成
//   npm run build:muse-soul -- --check  # 生成結果と一致するか検査だけする（不一致なら終了コード1）
//
// 組み立てロジックは scripts/lib/muse-soul.mjs。
// ---------------------------------------------------------------------------
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildMuseSoul, MUSE_SOUL_OUTPUT } from "./lib/muse-soul.mjs";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(rootDir, MUSE_SOUL_OUTPUT);
const expected = buildMuseSoul(rootDir);

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(outPath, "utf8").replace(/\r\n/g, "\n");
  } catch {
    // 未生成として扱う
  }
  if (current !== expected) {
    console.error(`${MUSE_SOUL_OUTPUT} が古くなっています。npm run build:muse-soul で再生成してください。`);
    process.exit(1);
  }
  console.log(`${MUSE_SOUL_OUTPUT} は最新です。`);
} else {
  writeFileSync(outPath, expected, "utf8");
  console.log(`${MUSE_SOUL_OUTPUT} を生成しました（${expected.length} 文字）。`);
}
