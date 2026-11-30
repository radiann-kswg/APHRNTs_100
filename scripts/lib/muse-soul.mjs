// ---------------------------------------------------------------------------
// muse-soul.mjs — Meta Muse 用の人格ファイル（.muse/SOUL.md）を組み立てる
//
// Muse はリポジトリを読めず、アプリ内の SOUL.md だけを人格として読む。そこで
// 人格の正本 SOUL.md の全文に、Muse 固有の追記（.muse/addendum.md：安全指針の要約・
// 自発的な声かけ・メモリーの扱い）を連結した 1 ファイルを生成する。
// 生成物を手で直さず、SOUL.md か .muse/addendum.md を直して再生成すること。
// ---------------------------------------------------------------------------
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const MUSE_SOUL_SOURCES = ["SOUL.md", ".muse/addendum.md"];
export const MUSE_SOUL_OUTPUT = ".muse/SOUL.md";

export const MUSE_SOUL_HEADER =
  "<!-- 自動生成ファイル: npm run build:muse-soul で SOUL.md + .muse/addendum.md から生成。直接編集しない -->";

const normalize = (text) => text.replace(/^﻿/, "").replace(/\r\n/g, "\n").trimEnd();

/** リポジトリルートを受け取り、.muse/SOUL.md に書くべき内容を返す。 */
export function buildMuseSoul(rootDir) {
  const parts = MUSE_SOUL_SOURCES.map((rel) => normalize(readFileSync(join(rootDir, rel), "utf8")));
  return [MUSE_SOUL_HEADER, ...parts].join("\n\n") + "\n";
}
