import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ALL_REFERENCES,
  CLAIMS,
  FACTORY,
  STATION_IDS as IDS,
  GAPS,
  NOT_APPLICABLE,
  GUIDE,
  RECOMMENDATIONS,
  STATIONS,
  STATION_IDS,
  TOOLS,
} from "./model.ts";

test("stations line up with their ids", () => {
  assert.deepEqual(
    STATIONS.map((s) => s.id),
    [...STATION_IDS],
  );
  STATIONS.forEach((s, i) => assert.equal(s.index, String(i + 1).padStart(2, "0")));
  for (const id of STATION_IDS) assert.ok(GUIDE[id], id);
});

test("reference ids are unique and every reference is dated and linked", () => {
  const ids = ALL_REFERENCES.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const r of ALL_REFERENCES) {
    assert.ok(r.date.trim(), r.id);
    assert.match(r.url, /^https:\/\//, r.id);
  }
});

test("every cited source exists", () => {
  const ids = new Set(ALL_REFERENCES.map((r) => r.id));
  const cited = [
    ...STATIONS.flatMap((s) => s.sources ?? []),
    ...Object.values(FACTORY).flatMap((f) => f.sources),
    ...Object.values(GUIDE).flatMap((g) => g.sources),
    ...RECOMMENDATIONS.flatMap((r) => r.sources),
    ...CLAIMS.flatMap((c) => c.sources),
  ];
  for (const id of cited) assert.ok(ids.has(id), id);
});

test("every source is cited somewhere", () => {
  const cited = new Set([
    ...STATIONS.flatMap((s) => s.sources ?? []),
    ...Object.values(FACTORY).flatMap((f) => f.sources),
    ...Object.values(GUIDE).flatMap((g) => g.sources),
    ...RECOMMENDATIONS.flatMap((r) => r.sources),
    ...CLAIMS.flatMap((c) => c.sources),
  ]);
  for (const r of ALL_REFERENCES) assert.ok(cited.has(r.id), `${r.id} is never cited`);
});

test("every recommendation and claim has a source and a unique id", () => {
  for (const list of [RECOMMENDATIONS, CLAIMS]) {
    const ids = list.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const x of list) assert.ok(x.sources.length > 0, x.id);
  }
});

test("every station has at least one recommendation", () => {
  for (const id of STATION_IDS)
    assert.ok(
      RECOMMENDATIONS.some((r) => r.station === id),
      id,
    );
});

test("tools and gaps point at real recommendations", () => {
  const ids = new Set(RECOMMENDATIONS.map((r) => r.id));
  for (const t of TOOLS) for (const f of t.fits) assert.ok(ids.has(f.rec), `${t.name} -> ${f.rec}`);
  for (const id of Object.keys(GAPS)) assert.ok(ids.has(id), id);
});

test("every station has a factory note, and only Viva's own stations can be skipped", () => {
  for (const id of IDS) assert.ok(FACTORY[id].change, id);
  assert.deepEqual(Object.keys(NOT_APPLICABLE).sort(), ["map", "merge", "viva"]);
});
