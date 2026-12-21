// logs/YYYY-MM-DD.md → iPhone ヘルスケア取り込み用 CSV を出力する。
//
// 使い方:
//   npm run export:healthkit                              # 全期間 → .cache/exports/healthkit/
//   npm run export:healthkit -- --from 2026-12-21         # その日以降だけ（取り込み済みの境界の翌日を指定）
//   npm run export:healthkit -- --from 2026-12-21 --out "C:/Users/<you>/iCloudDrive/..."
//
// 出力: health-daily_sleep.csv / health-daily_headache.csv / health-daily_reference-only.csv
// 注意: logs/ を読むだけで書き換えない。外部送信もしない。既定の出力先は git 管理外。
//       --out にクラウド同期フォルダを指定した場合、そこから先の同期は本人の判断による。
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHealthkitCsvs } from './lib/healthkit-csv.mjs';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const from = opt('from') ?? '0000-00-00';
const to = opt('to') ?? '9999-99-99';
const outDir = resolve(opt('out') ?? join(rootDir, '.cache', 'exports', 'healthkit'));

const days = readdirSync(join(rootDir, 'logs'))
  .filter((name) => /^\d{4}-\d{2}-\d{2}\.md$/.test(name))
  .map((name) => name.slice(0, 10))
  .filter((date) => date >= from && date <= to)
  .sort()
  .map((date) => ({ date, markdown: readFileSync(join(rootDir, 'logs', `${date}.md`), 'utf8') }));

const csvs = buildHealthkitCsvs(days);
mkdirSync(outDir, { recursive: true });
for (const [key, text] of Object.entries(csvs)) {
  const name = key === 'reference' ? 'health-daily_reference-only.csv' : `health-daily_${key}.csv`;
  writeFileSync(join(outDir, name), text);
  console.log(`${name}: ${text.trimEnd().split('\n').length - 1} 行`);
}
console.log(`出力先: ${outDir}（${days.length} 日ぶんを読み取り）`);
