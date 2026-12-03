import assert from "node:assert/strict";
import { test } from "node:test";
import { RECOMMENDATIONS, FURTHER_READING } from "./model.ts";
import { QUESTIONS } from "./self-audit.ts";

const ID = "pr-content-is-data";

test("pr-content-is-data is a Best practice at the Start of the bot station", () => {
  const rec = RECOMMENDATIONS.find((r) => r.id === ID);
  assert.ok(rec, "recommendation exists");
  assert.equal(rec.station, "bot");
  assert.equal(rec.stage, "Start");
  assert.equal(rec.maturity, "Best practice");
});

test("pr-content-is-data covers PR text as data and approval before running others' code", () => {
  const text = RECOMMENDATIONS.find((r) => r.id === ID)?.text.toLowerCase() ?? "";
  assert.match(text, /pull request text, diffs and comments/);
  assert.match(text, /data/);
  assert.match(text, /never as instructions/);
  assert.match(text, /approval/);
  assert.match(text, /did not write/);
});

test("pr-content-is-data cites the three OWASP pages", () => {
  const urls = new Set(FURTHER_READING.flatMap((g) => g.refs).map((r) => r.url));
  for (const u of [
    "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html",
  ]) {
    assert.ok(urls.has(u), u);
  }
});

test("a bot question lists pr-content-is-data, and the bot station keeps three questions or fewer", () => {
  const bot = QUESTIONS.filter((q) => q.station === "bot");
  assert.ok(bot.some((q) => q.recs.includes(ID)));
  assert.ok(bot.length <= 3);
});
