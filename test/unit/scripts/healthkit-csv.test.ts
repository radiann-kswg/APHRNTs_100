import { describe, expect, it } from "vitest";
// @ts-expect-error -- .mjs モジュールに型宣言はない
import { buildHealthkitCsvs, parseHeadache, sleepSpan } from "../../../scripts/lib/healthkit-csv.mjs";

describe("sleepSpan", () => {
  it("夜の入眠は前日、未明の入眠は当日として扱う", () => {
    expect(sleepSpan("2026-07-18", "22:30", "07:00")).toEqual({
      start: "2026-07-17T22:30:00+09:00",
      end: "2026-07-18T07:00:00+09:00",
    });
    expect(sleepSpan("2026-07-18", "01:30", "08:00")?.start).toBe("2026-07-18T01:30:00+09:00");
  });
  it("片方が無い・長さが不自然な区間は作らない", () => {
    expect(sleepSpan("2026-07-18", undefined, "07:00")).toBeUndefined();
    expect(sleepSpan("2026-07-18", "21:00", "20:00")).toBeUndefined();
  });
});

describe("parseHeadache", () => {
  it("正典の1行だけを拾い、自由記述の言及は拾わない", () => {
    expect(parseHeadache("- 頭痛: 軽度")).toBe("mild");
    expect(parseHeadache("頭痛：あり")).toBe("unspecified");
    expect(parseHeadache("- 頭痛薬は報告なし\n- 朝からの頭痛は治まった")).toBeUndefined();
  });
});

describe("buildHealthkitCsvs", () => {
  it("睡眠・頭痛・参照用の3つのCSVを組み立てる", () => {
    const markdown = [
      "## 体調・気分", "気分: 8/10", "- エネルギー 6/10", "- 頭痛: 中等度", "気分: 5/10",
      "## 睡眠・生活習慣", "- 👁‍🗨 起床時刻: 7:00 ／ 💤 入眠時刻: 22:30・眠りの質 4（5段階）",
      "## 服薬", "- 朝🌄: [x] 済 ／ 夜🌙: [ ]",
    ].join("\n");
    const csvs = buildHealthkitCsvs([{ date: "2026-07-18", markdown }, { date: "2026-07-19", markdown: "# 空の日" }]);
    expect(csvs.sleep).toBe(
      "Start Date,End Date,sleep analysis\n2026-07-17T22:30:00+09:00,2026-07-18T07:00:00+09:00,asleep\n",
    );
    expect(csvs.headache).toBe("Start Date,End Date,headache\n2026-07-18,2026-07-18,moderate\n");
    expect(csvs.reference.split("\n").slice(1, 3)).toEqual([
      "2026-07-18,8,0.56,Pleasant,6,4,1,,,0,,5",
      "2026-07-19,,,,,,,,,,,",
    ]);
  });
});
