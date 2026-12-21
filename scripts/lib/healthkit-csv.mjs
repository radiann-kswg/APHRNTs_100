// ---------------------------------------------------------------------------
// healthkit-csv.mjs — logs/ → iPhone ヘルスケア取り込み用 CSV（純関数のみ）
//
// 出力形式は Health CSV Importer の `Start Date,End Date,<型>`。
// 気分・エネルギー・眠りの質・服薬は対応する取り込み型が無いため参照用 CSV に分ける。
// 読み取りは週間レポートと同じ parseDailyLogForWeekly（正典書式は logs/README.md）。
// 値を推測・捏造しない: 読み取れない項目は空欄、睡眠は入眠・起床の両方がある日だけ。
// ---------------------------------------------------------------------------
import { parseDailyLogForWeekly, shiftDateString } from './weekly-aggregate.mjs';

const normalize = (s) =>
  s.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/：/g, ':');

function readTime(markdown, word) {
  const m = normalize(markdown).match(new RegExp(`${word}(?:時刻)?[^0-9\\n]{0,6}(\\d{1,2}):(\\d{2})`));
  return m && +m[1] < 24 && +m[2] < 60 ? `${m[1].padStart(2, '0')}:${m[2]}` : undefined;
}

const iso = (date, time) => `${date}T${time}:00+09:00`; // ログの時刻は日本時間

/**
 * その日のファイルの入眠・起床から睡眠区間を作る。
 * 入眠が12時以降なら前日の夜、12時前なら当日の未明とみなす。2〜16時間に収まらなければ捨てる。
 */
export function sleepSpan(date, bedtime, wake) {
  if (!bedtime || !wake) return undefined;
  const startDay = +bedtime.slice(0, 2) >= 12 ? shiftDateString(date, -1) : date;
  const hours = (Date.parse(iso(date, wake)) - Date.parse(iso(startDay, bedtime))) / 3.6e6;
  return hours >= 2 && hours <= 16 ? { start: iso(startDay, bedtime), end: iso(date, wake) } : undefined;
}

// 頭痛は「頭痛薬は報告なし」等の言及が多く自由記述からは判定できないため、
// 正典の1行（logs/README.md）「頭痛: あり／軽度／中等度／重度」がある日だけ拾う。
const HEADACHE_SEVERITY = { あり: 'unspecified', 軽度: 'mild', 中等度: 'moderate', 重度: 'severe' };
export function parseHeadache(markdown) {
  const m = normalize(markdown).match(/^[-*\s]*頭痛(?:🤕)?\s*:\s*(あり|軽度|中等度|重度)/m);
  return m ? HEADACHE_SEVERITY[m[1]] : undefined;
}

const MOOD_LABELS = [
  'Very Unpleasant', 'Very Unpleasant', 'Unpleasant', 'Slightly Unpleasant', 'Neutral',
  'Neutral', 'Slightly Pleasant', 'Pleasant', 'Very Pleasant', 'Very Pleasant',
];
const slot = (v) => (v === true ? 1 : v === false ? 0 : '');

/**
 * @param {Array<{ date: string, markdown: string }>} days 日付順
 * @returns {{ sleep: string, headache: string, reference: string }} 各 CSV の全文
 */
export function buildHealthkitCsvs(days) {
  const sleep = ['Start Date,End Date,sleep analysis'];
  const headache = ['Start Date,End Date,headache'];
  const reference = ['date,mood,mood_valence,mood_label,energy,sleep_quality_5,med_morning,med_midday,med_aftermeal,med_night,prn_count,mood_others'];
  for (const { date, markdown } of days) {
    const p = parseDailyLogForWeekly(markdown);
    const span = sleepSpan(date, readTime(markdown, '入眠'), readTime(markdown, '起床'));
    if (span) sleep.push(`${span.start},${span.end},asleep`);
    const severity = parseHeadache(markdown);
    if (severity) headache.push(`${date},${date},${severity}`);
    // 1日に複数の「気分: N/10」がある日は先頭（Health Sheet）を採り、残りは mood_others に並べる
    const moods = [...normalize(markdown).matchAll(/気分\s*:\s*(\d{1,2})\s*\/\s*10/g)]
      .map((m) => +m[1]).filter((n) => n >= 1 && n <= 10);
    reference.push([
      date, p.mood ?? '',
      p.mood === undefined ? '' : Math.round(((p.mood - 5.5) / 4.5) * 100) / 100,
      p.mood === undefined ? '' : MOOD_LABELS[p.mood - 1],
      p.energy ?? '', p.sleepQuality ?? '',
      slot(p.meds.morning), slot(p.meds.midday), slot(p.meds.afterMeal), slot(p.meds.night),
      p.prnCount ?? '', moods.slice(1).join('/'),
    ].join(','));
  }
  const text = (lines) => lines.join('\n') + '\n';
  return { sleep: text(sleep), headache: text(headache), reference: text(reference) };
}
