# Tracepath

A dependency-aware Gantt planner with cycle detection, critical path analysis and schedule slack.

[Open interactive demo](https://anhvu1107.github.io/fullstack-showcase/apps/tracepath-planner/) · [CI results](https://github.com/Anhvu1107/fullstack-showcase/actions/workflows/check.yml) · [Business rules](src/domain.ts) · [API tests](test/api.test.ts)

![Tracepath running with sample data](docs/preview.png)

## Try it

Change UI implementation from six days to eight and observe the release shift. Make Discovery depend on Release to test cycle rejection.

The GitHub Pages demo stores sample data in your browser. Use **Reset demo** to restore the starting state. Run the server below to try the API and SQLite persistence.

## How it works

A depth-first traversal computes earliest finishes and detects back edges. A reverse pass calculates latest starts and total slack. Zero-slack tasks form the critical path. The same calculation validates every save on the server.

The planner accepts 30 activities with whole-day durations. It assumes finish-to-start dependencies, no holidays and unlimited parallel capacity. It does not level resources.

## Run locally

Use Node.js 24.2 or newer and npm. No external services or API keys are required.

```sh
git clone https://github.com/Anhvu1107/fullstack-showcase.git
cd fullstack-showcase
npm ci
cd apps/tracepath-planner
npm run build
npm start
```

Open [localhost on port 3000](http://127.0.0.1:3000). Set `PORT` or `DB_PATH` to override the defaults. The local database is `plan.db`. For a disposable session use `DB_PATH=:memory:`.

## API

| Request                 | Result                                                             |
| ----------------------- | ------------------------------------------------------------------ |
| GET `/api/plan`         | Latest state and version                                           |
| POST `/api/plan`        | Check the supplied version, apply a command and persist the result |
| GET `/api/plan/report`  | Computed duration and earliest start with total slack per task     |
| GET `/api/plan/history` | Latest 30 revisions, operation names and UTC timestamps            |

Send the following JSON to `POST /api/plan` with `Content-Type: application/json` on a fresh database. Use the latest version from GET for later edits.

```json
{
  "version": 0,
  "action": {
    "type": "save",
    "task": {
      "id": 4,
      "title": "UI implementation",
      "days": 8,
      "after": [2, 3]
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
