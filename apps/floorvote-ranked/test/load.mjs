import { benchmark } from "../../../shared/testing/load.mjs";
import { createApi } from "../src/server.ts";
import * as domain from "../src/domain.ts";

const resource = "/api/election";
const command = (version) => ({
  type: "vote",
  ranking: version % 2 ? [0, 1, 2, 3] : [3, 1, 0, 2],
});
await benchmark(import.meta.url, createApi, domain, resource, command);
