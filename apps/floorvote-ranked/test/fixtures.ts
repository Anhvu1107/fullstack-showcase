import type { apply } from "../src/domain";
type Action = Parameters<typeof apply>[1];
export const example: Action = { type: "vote", ranking: [3, 0, 1, 2] };
export const rejected: Action = { type: "vote", ranking: [1, 1] };
