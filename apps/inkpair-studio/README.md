# Inkpair

A color token studio with live contrast analysis, accessible color suggestions and CSS export.

[Open interactive demo](https://anhvu1107.github.io/fullstack-showcase/apps/inkpair-studio/) · [CI results](https://github.com/Anhvu1107/fullstack-showcase/actions/workflows/check.yml) · [Business rules](src/domain.ts) · [API tests](test/api.test.ts)

![Inkpair running with sample data](docs/preview.png)

## Try it

Select **Fix contrast** and compare the new text color against the original. Save a pair, swap colors or export the current foreground and background as CSS variables.

The GitHub Pages demo stores sample data in your browser. Use **Reset demo** to restore the starting state. Run the server below to try the API and SQLite persistence.

## How it works

The checker converts sRGB channels into linear light, then calculates relative luminance. A suggestion blends the foreground toward black or white until the quantized color passes 4.5:1. Pass indicators use unrounded values.

The checker models solid, opaque sRGB colors. The suggestion minimizes the interpolation step on two paths, without claiming perceptual optimality. Typography and interaction still require manual review.

## Run locally

Use Node.js 24.2 or newer and npm. No external services or API keys are required.

```sh
git clone https://github.com/Anhvu1107/fullstack-showcase.git
cd fullstack-showcase
npm ci
cd apps/inkpair-studio
npm run build
npm start
```

Open [localhost on port 3000](http://127.0.0.1:3000). Set `PORT` or `DB_PATH` to override the defaults. The local database is `palettes.db`. For a disposable session use `DB_PATH=:memory:`.

## API

| Request                     | Result                                                             |
| --------------------------- | ------------------------------------------------------------------ |
| GET `/api/palettes`         | Latest state and version                                           |
| POST `/api/palettes`        | Check the supplied version, apply a command and persist the result |
| GET `/api/palettes/report`  | Computed contrast ratios and normal-text AA results                |
| GET `/api/palettes/history` | Latest 30 revisions, operation names and UTC timestamps            |

Send the following JSON to `POST /api/palettes` with `Content-Type: application/json` on a fresh database. Use the latest version from GET for later edits.

```json
{
  "version": 0,
  "action": {
    "type": "save",
    "pair": {
      "fg": "#000000",
      "bg": "#ffffff"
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
