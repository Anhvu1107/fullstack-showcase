import serve from "@fastify/static";
import { resolve } from "node:path";
import { createApi } from "./server.ts";
const api = createApi(process.env.DB_PATH ?? "palettes.db");
await api.register(serve, { root: resolve("dist") });
const url = await api.listen({
  port: Number(process.env.PORT ?? 3000),
  host: "127.0.0.1",
});
console.log("Inkpair is ready at " + url);
