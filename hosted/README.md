# Anhvu1107 · Hosted portfolio

This deployment uses the React interfaces and typed business rules from ten [portfolio projects](https://github.com/Anhvu1107/fullstack-showcase). A single Worker serves the client bundles and the JSON API. Cloudflare D1 persists project state.

## Access

The gallery is public. Choose Sign in with ChatGPT, then open any app. The Sites gateway authenticates visitors before the Worker receives a site-specific ID. The Worker stores a hash of that ID and never writes names or email addresses to D1. The hosted gateway is a required trust boundary. Do not expose a raw development server or Worker that lets an Internet client forge identity headers.

Each account starts as Admin of its own personal projects. Use Team to grant a colleague Viewer or Editor access to the current project by workspace ID and send them the members-only link. The link alone conveys no permission. The server checks membership when reading and inside the write statement. Use sample data only. Reset sample replaces the current project data, increments the revision and keeps the last 30 operations.

## Persistence

Each workspace and project pair has one row. An atomic conditional [SQLite upsert](https://www.sqlite.org/lang_upsert.html) compares revisions and checks authorization. The state and bounded receipt list are committed together. Commands use unique retry keys scoped to the actor. The API caps changes at 90 per account per minute, app snapshots at 256 KiB and each project at 20 collaborators. The write budget includes invalid authenticated write attempts. Read endpoints are authenticated except for the session check and a limited database readiness probe.

## Reproduce

Use Node 24, run `npm ci`, `npm run check`, `npm run build` and `npm test`. Set `CHROME_CHANNEL=chrome` if you have Chrome installed, or install Chromium with Playwright. Run `npm run test:browser` to exercise the packaged Worker and local D1 at 390 and 1360 pixels. Synthetic identities exist only inside isolated loopback tests.

The hosted project uses Sites-managed sign-in with a DB binding and the ordered schema in drizzle. Apply schema changes through migrations. The standalone repositories remain independent Fastify and SQLite projects. Their local benchmarks do not measure the deployed Worker.
