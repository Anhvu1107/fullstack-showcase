# Full-stack projects

[Xem portfolio tiếng Việt](https://anhvu1107.github.io/fullstack-showcase/vi.html) · [Browse all ten interactive demos](https://anhvu1107.github.io/fullstack-showcase/)

[![Project gallery with Wayline and Seatline](gallery.png)](https://anhvu1107.github.io/fullstack-showcase/)

Each application pairs a React interface with a TypeScript and Fastify API backed by SQLite. The hosted demos use sample data in browser storage. The repositories include instructions for running the connected version locally.

| Project                                                                                       | Engineering focus                                                                             | Preview                                                                        |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Wayline](https://github.com/Anhvu1107/wayline-dispatch)                                      | Compare a driver's original run with the shortest round trip through up to nine stops.        | [Demo](https://anhvu1107.github.io/wayline-dispatch/)                          |
| [Seatline](https://github.com/Anhvu1107/seatline-booking)                                     | Find adjacent seats, reserve a group and see how the API handles competing requests.          | [Demo](https://anhvu1107.github.io/seatline-booking/)                          |
| [Frostline](https://github.com/Anhvu1107/frostline-monitor)                                   | Simulate temperature changes and see when a room enters or recovers from an alert.            | [Demo](https://anhvu1107.github.io/frostline-monitor/)                         |
| [Tracepath](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/tracepath-planner) | Adjust an estimate and trace the dependencies that move the release date.                     | [Demo](https://anhvu1107.github.io/fullstack-showcase/apps/tracepath-planner/) |
| [Clearsheet](https://github.com/Anhvu1107/clearsheet-reconcile)                               | Import payments, match unique references and review ambiguous amounts manually.               | [Demo](https://anhvu1107.github.io/clearsheet-reconcile/)                      |
| [Switchyard](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/switchyard-flags) | Preview a cohort of 200 users, publish a rule and restore its previous value.                 | [Demo](https://anhvu1107.github.io/fullstack-showcase/apps/switchyard-flags/)  |
| [Lotwise](https://github.com/Anhvu1107/lotwise-inventory)                                     | Split an order across lots in expiry order and protect the ledger against partial deductions. | [Demo](https://anhvu1107.github.io/lotwise-inventory/)                         |
| [Shiftweave](https://github.com/Anhvu1107/shiftweave-roster)                                  | Build a weekly roster while enforcing rest periods, daily coverage and hour limits.           | [Demo](https://anhvu1107.github.io/shiftweave-roster/)                         |
| [Inkpair](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/inkpair-studio)      | Compare foreground and background colors, adjust the text for readability and export CSS.     | [Demo](https://anhvu1107.github.io/fullstack-showcase/apps/inkpair-studio/)    |
| [Floorvote](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/floorvote-ranked)  | Cast a sample ballot and replay each round as votes transfer between topics.                  | [Demo](https://anhvu1107.github.io/fullstack-showcase/apps/floorvote-ranked/)  |

The gallery uses static HTML and CSS. JavaScript filters the cards by area of work. Open `index.html` directly or serve it with a static HTTP server.

## Run the workspace

This repository includes the gallery and four independent npm workspaces. The other six projects have dedicated repositories linked above.

Use Node.js 24.2 or newer. Install once at the repository root.

```sh
npm ci
npm test
npm run build
npm start --workspace=tracepath-planner
```

Open [the local app](http://127.0.0.1:3000). Change the workspace to `inkpair-studio`, `switchyard-flags` or `floorvote-ranked` to run another project. Each app has its own database. To start several at once, give them different `PORT` values.

For browser checks, run `npx playwright-core install chromium` followed by `npm run test:browser`. Running `npm run demo` builds the complete static site in `dist/`. The connected builds stay in each application’s own `dist/` directory. The gallery collects standalone bundles from `demo-dist/`.

## Accounts and performance

Activate `admin` with the private one-time code printed on first startup. Use **Team** to invite an Editor or Viewer and inspect activity. Each connected app enforces its own role checks. The public demos only simulate Viewer and Editor in the browser.

[Account setup and roles](docs/ACCESS.md) · [Load tests across all ten apps](docs/LOAD.md) · [Access tests](shared/testing/access-suite.ts)

## Shared code

- [Service](shared/service.ts) acquires a SQLite write lock and pairs committed revisions with optional idempotency receipts.
- [Workspace client](shared/workspace.ts) keeps browser storage separate from connected API calls.
- [React shell](shared/shell.tsx) manages refreshes, conflict feedback and recovery. Each app supplies its own typed commands, state validator and interface.
- [Gallery tests](gallery.test.mjs) check both language editions against the same ten projects.

## Start with a problem

- **Concurrency** — [Seatline](https://github.com/Anhvu1107/seatline-booking) rejects a stale booking before it can overwrite an accepted one.
- **Algorithms** — [Wayline](https://github.com/Anhvu1107/wayline-dispatch) compares a proposed route against an exact solution for a small number of stops.
- **Observability** — [Frostline](https://github.com/Anhvu1107/frostline-monitor) separates incident acknowledgment from recovery.
- **Scheduling** — [Tracepath](apps/tracepath-planner) propagates changes in estimates through a dependency graph.
