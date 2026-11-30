import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SAFETY_HOTLINES } from "../../../src/bot/character/safety-policy.js";
// tsconfig の typecheck 対象は src/ のみなので、型宣言なしの .mjs importでよい。
// @ts-expect-error -- .mjs モジュールに型宣言はない
import { buildMuseSoul, MUSE_SOUL_OUTPUT } from "../../../scripts/lib/muse-soul.mjs";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const read = (rel: string) => readFileSync(join(repoRoot, rel), "utf8").replace(/\r\n/g, "\n");

// AGENTS.md（SSOT）の「エージェント別の入口」に載る各ツールの入口
const THIN_ENTRYPOINTS: Array<{ file: string; agentsLink: string }> = [
  { file: "CLAUDE.md", agentsLink: "./AGENTS.md" },
  { file: ".github/copilot-instructions.md", agentsLink: "../AGENTS.md" },
  { file: "GPT.md", agentsLink: "./AGENTS.md" },
  { file: ".muse/README.md", agentsLink: "../AGENTS.md" },
];

const GPT_PASTE_LIMIT = 8000; // カスタムGPTの指示欄の上限

function extractPasteBlock(markdown: string): string {
  const match = markdown.match(/<!-- paste:start -->\n([\s\S]*?)\n<!-- paste:end -->/);
  if (!match?.[1]) throw new Error("paste:start / paste:end マーカーが見つからない");
  return match[1];
}

function defaultHotlineNumbers(markdown: string): Set<string> {
  // 既定の案内を構成する入れ子の箇条書きだけを調べる。オフ時の緊急連絡先は含めない。
  const numbers = markdown.split("\n")
    .filter((line) => /^ {2,}- /.test(line))
    .flatMap((line) => line.match(/\b(?:\d{2,4}-\d{1,4}-\d{3,4}|119|110)\b/g) ?? []);
  return new Set(numbers);
}

describe("agent entrypoints stay in sync with AGENTS.md (SSOT)", () => {
  const agentsMd = read("AGENTS.md");

  it.each(THIN_ENTRYPOINTS)("$file points back to AGENTS.md and is listed in AGENTS.md", ({ file, agentsLink }) => {
    expect(read(file)).toContain(`](${agentsLink}`);
    const listedAs = file === ".muse/README.md" ? "./.muse/README.md" : `./${file}`;
    expect(agentsMd).toContain(`](${listedAs})`);
  });

  it(`${MUSE_SOUL_OUTPUT} is regenerated from SOUL.md + .muse/addendum.md (run npm run build:muse-soul)`, () => {
    expect(read(MUSE_SOUL_OUTPUT)).toBe(buildMuseSoul(repoRoot));
  });

  it("the Muse and ChatGPT default guidance carries the hotline numbers listed in AGENTS.md", () => {
    const expected = defaultHotlineNumbers(agentsMd);
    const derived = [read(".muse/addendum.md"), extractPasteBlock(read("docs/gpt-project-instructions.md"))];
    expect([...expected]).toEqual(expect.arrayContaining(Object.values(SAFETY_HOTLINES)));
    for (const text of derived) expect(defaultHotlineNumbers(text)).toEqual(expected);
  });

  it(`the ChatGPT paste block fits the ${GPT_PASTE_LIMIT}-character instructions limit`, () => {
    expect(extractPasteBlock(read("docs/gpt-project-instructions.md")).length).toBeLessThanOrEqual(GPT_PASTE_LIMIT);
  });
});
