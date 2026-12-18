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

test("stored snapshots reject malformed state", () => {
  assert.ok(d.savedState.safeParse(d.initial).success);
  assert.equal(d.savedState.safeParse({}).success, false);
});

test("every eliminated vote is explained by a transfer or exhaustion", () => {
  const rounds = d.report(d.initial);
  for (let i = 1; i < rounds.length; i++) {
    const previous = rounds[i - 1];
    assert.equal(
      d.transfers(rounds, i).reduce((sum, t) => sum + t.gain, 0),
      previous.counts[previous.eliminated!],
    );
  }
  assert.equal(
    d.transfers(rounds, 1).find((x) => x.name === "Exhausted")?.gain,
    1,
  );
});
