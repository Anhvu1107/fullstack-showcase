import { test } from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain";

test("exhausted ballots leave the majority denominator", () => {
  const rounds = d.report(d.initial);
  assert.equal(rounds[0].eliminated, 3);
  assert.equal(rounds[1].active, 41);
  assert.equal(rounds[1].exhausted, 1);
  assert.equal(rounds.at(-1)!.winner, 0);
});
test("a tied minimum stops counting without an arbitrary choice", () => {
  const [r] = d.report({ ballots: [[0], [1], [2], [3]] });
  assert.deepEqual(r.tie, [0, 1, 2, 3]);
  assert.equal(r.winner, undefined);
});
test("a strict majority ends counting immediately", () =>
  assert.equal(d.report({ ballots: [[1], [1], [2]] }).length, 1));
