# Switchyard

A feature flag console with deterministic rollouts, cohort previews and an evaluation API.

[Open interactive demo](https://anhvu1107.github.io/fullstack-showcase/apps/switchyard-flags/) · [CI results](https://github.com/Anhvu1107/fullstack-showcase/actions/workflows/check.yml) · [Business rules](src/domain.ts) · [API tests](test/api.test.ts)

![Switchyard running with sample data](docs/preview.png)

## Try it

Move the slider and select a square to inspect a sample user. Publish the draft, then restore the previous value.

The GitHub Pages demo stores sample data in your browser. Use **Reset demo** to restore the starting state. Run the server below to try the API and SQLite persistence.

## How it works

A flag-specific FNV-1a hash maps a UTF-8 user key into one of 10,000 buckets. Increasing exposure preserves the original cohort. A 200-user preview shows sampling variation. Publishing snapshots the previous rule for rollback.

Flag keys are preconfigured. The hash provides stable sampling only. Keep authorization and access control separate from flag evaluation. Restore points retain the most recent twelve rule changes.

## Run locally

Use Node.js 24.2 or newer and npm. No external services or API keys are required.

```sh
git clone https://github.com/Anhvu1107/fullstack-showcase.git
cd fullstack-showcase
npm ci
cd apps/switchyard-flags
npm run build
npm start
```

Open [localhost on port 3000](http://127.0.0.1:3000). Set `PORT` or `DB_PATH` to override the defaults. The local database is `flags.db`. For a disposable session use `DB_PATH=:memory:`.

## API

| Request                                                   | Result                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------ |
| GET `/api/flags`                                          | Latest state and version                                           |
| POST `/api/flags`                                         | Check the supplied version, apply a command and persist the result |
| GET `/api/flags/report`                                   | Computed effective exposure percentage by flag                     |
| GET `/api/flags/history`                                  | Latest 30 revisions, operation names and UTC timestamps            |
| GET `/api/flags/evaluate?flag=smart-search&user=guest-19` | Evaluate the published rollout for a user key                      |

Send the following JSON to `POST /api/flags` with `Content-Type: application/json` on a fresh database. Use the latest version from GET for later edits.

```json
{
  "version": 0,
  "action": {
    "type": "publish",
    "flag": {
      "key": "smart-search",
      "enabled": true,
      "percent": 50
    }
  }
}
```

[Fastify](src/server.ts) validates input with Zod. Each write acquires a SQLite writer lock before checking the version. Malformed commands return 400, stale writes return 409 and rejected business rules return 422. A failure leaves the current revision intact.

[React](src/App.tsx) shares the TypeScript rules with the server. The connected UI checks for changes every five seconds while visible. The standalone browser demo uses local storage and cannot provide SQLite transaction guarantees.

## Verification

```sh
npm test
npm run build
npx playwright-core install chromium
npm run test:browser
```

The tests exercise the domain rules, competing updates, rollback and reopening a file-backed database. The browser check starts a temporary server and exercises the built UI at 1360 and 390 pixels. Use `npm run dev:demo` to iterate on the standalone version.

## Scope

This is a local, single-workspace portfolio app with synthetic data. The API binds to loopback and has no user authentication. Each revision stores a whole snapshot for straightforward recovery and inspection. For a shared deployment, add identity and permissions, normalize growing collections and define a retention policy before exposing the service.
