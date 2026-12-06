import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_REFERENCES, CHECK_DATE_MAX_AGE_DAYS, TOOLS_CHECKED } from "./model.ts";

const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
];
const DAY_MS = 24 * 60 * 60 * 1000;
const DATE = /(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})/;

/** Parse "D Month YYYY" (UTC). Returns undefined if it does not match. */
function parseDate(text: string): number | undefined {
  const m = DATE.exec(text);
  if (!m) return undefined;
  return Date.UTC(Number(m[3]), MONTHS.indexOf(m[2]), Number(m[1]));
}

export type CheckDate = { label: string; text: string };

/** Warnings for check-dates older than the limit. Publication dates are never passed in. */
export function staleWarnings(dates: CheckDate[], now: number, maxDays = CHECK_DATE_MAX_AGE_DAYS): string[] {
  const out: string[] = [];
  for (const d of dates) {
    const t = parseDate(d.text);
    assert.ok(t !== undefined, `${d.label}: cannot parse check-date "${d.text}"`);
    const age = Math.floor((now - t) / DAY_MS);
    if (age > maxDays) out.push(`${d.label} was checked ${age} days ago (limit ${maxDays}): "${d.text}"`);
  }
  return out;
}

/** Only dates of the form "Checked D Month YYYY" are check-dates. */
function referenceCheckDates(): CheckDate[] {
  return ALL_REFERENCES.filter((r) => /^Checked /.test(r.date)).map((r) => ({
    label: `reference ${r.id}`,
    text: r.date,
  }));
}

test("a check-date older than the limit produces a warning and does not fail", () => {
  const now = Date.UTC(2026, 11, 6);
  const warnings = staleWarnings([{ label: "fixture", text: "Checked 1 January 2026" }], now);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /fixture was checked \d+ days ago/);
  assert.deepEqual(staleWarnings([{ label: "fixture", text: "Checked 1 December 2026" }], now), []);
});

test("publication dates are ignored", () => {
  const now = Date.UTC(2026, 11, 6);
  const refs = [{ date: "March 2021", id: "pub" }, { date: "29 January 2020", id: "pub2" }];
  const dates = refs.filter((r) => /^Checked /.test(r.date)).map((r) => ({ label: r.id, text: r.date }));
  assert.deepEqual(staleWarnings(dates, now), []);
});

test("check-dates in the repo are fresh (warns only)", () => {
  const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
  const m = /Last checked (\d{1,2} [A-Za-z]+ \d{4})/.exec(readme);
  assert.ok(m, "README has a 'Last checked D Month YYYY' line");
  const dates: CheckDate[] = [
    { label: "TOOLS_CHECKED", text: TOOLS_CHECKED },
    { label: "README Last checked", text: m[1] },
    ...referenceCheckDates(),
  ];
  for (const w of staleWarnings(dates, Date.now())) {
    process.emitWarning(w, { code: "VIVA_STALE_CHECK_DATE" });
  }
});
