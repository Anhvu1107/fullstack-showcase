import { z } from "zod";

export const titles = [
  "Design systems",
  "Edge computing",
  "Creative coding",
  "Open hardware",
];
export const schema = z.strictObject({
  type: z.literal("vote"),
  ranking: z.array(z.int().min(0).max(3)).min(1).max(4),
});
export type State = { ballots: number[][] };
const votes = (count: number, ...order: number[]) =>
  Array.from({ length: count }, () => [...order]);
export const initial: State = {
  ballots: [
    ...votes(14, 0, 2, 1),
    ...votes(12, 1, 2),
    ...votes(10, 2, 0),
    ...votes(3, 3, 2),
    ...votes(2, 3, 1),
    [3],
  ],
};
export function apply(
  s: State,
  a: z.infer<typeof schema>,
  _revision: number,
): State {
  if (new Set(a.ranking).size !== a.ranking.length)
    throw new RangeError("Rank each option at most once.");
  if (s.ballots.length >= 1000)
    throw new RangeError("This poll has reached 1,000 ballots.");
  return { ballots: [...s.ballots, a.ranking] };
}
type Round = {
  counts: number[];
  active: number;
  exhausted: number;
  excluded: number[];
  winner?: number;
  eliminated?: number;
  tie?: number[];
};
export function report(s: State) {
  const excluded: number[] = [];
  const rounds: Round[] = [];
  while (excluded.length < titles.length) {
    const counts = titles.map(() => 0);
    for (const ballot of s.ballots) {
      const id = ballot.find((x) => !excluded.includes(x));
      if (id !== undefined) counts[id]++;
    }
    const active = counts.reduce((a, b) => a + b, 0);
    const round: Round = {
      counts,
      active,
      exhausted: s.ballots.length - active,
      excluded: [...excluded],
    };
    rounds.push(round);
    const winner = counts.findIndex((n) => n > active / 2);
    if (winner !== -1) {
      round.winner = winner;
      break;
    }
    const remaining = titles
      .map((_, i) => i)
      .filter((i) => !excluded.includes(i));
    const min = Math.min(...remaining.map((i) => counts[i]));
    const bottom = remaining.filter((i) => counts[i] === min);
    // Pause for a human tie break instead of giving priority to array order.
    if (bottom.length !== 1) {
      round.tie = bottom;
      break;
    }
    round.eliminated = bottom[0];
    excluded.push(bottom[0]);
  }
  return rounds;
}

// Validate persisted data before it reaches a view.
export const savedState = z.object({
  ballots: z.array(schema.shape.ranking).max(1000),
});

export function transfers(rounds: Round[], index: number) {
  if (index === 0) return [];
  const previous = rounds[index - 1],
    current = rounds[index];
  const result = titles.map((name, id) => ({
    name,
    gain: current.counts[id] - previous.counts[id],
  }));
  result.push({
    name: "Exhausted",
    gain: current.exhausted - previous.exhausted,
  });
  return result.filter((r) => r.gain > 0);
}
