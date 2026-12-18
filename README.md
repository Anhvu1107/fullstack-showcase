# Full-stack projects

[Xem portfolio tiếng Việt](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/vi.html) · [Open the live portfolio](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/)

[![Project gallery with Wayline and Seatline](gallery.png)](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/)

**Sign in with ChatGPT once to try all ten applications.** Each account starts with private sample data. Changes survive a reload. The [hosted implementation](hosted) serves a React client and a Cloudflare Worker API backed by D1. The independent Fastify and SQLite versions remain available for local development.

### Try it in a minute

1. Open [Seatline](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/seatline-booking/), sign in, choose **Best available**, then **Reserve seats**.
2. Refresh the page and open **Team → Activity** to verify the committed version. Use **Reset sample** to restore the sample data.
3. Open any other application with the same login. Each project has separate records. To collaborate, grant a Viewer or Editor role by workspace ID and send the members-only link. Use sample data only.

| Project                                                                                       | Engineering focus                                                                             | Preview                                                                        |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Wayline](https://github.com/Anhvu1107/wayline-dispatch)                                      | Compare a driver's original run with the shortest round trip through up to nine stops.        | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/wayline-dispatch/)                          |
| [Seatline](https://github.com/Anhvu1107/seatline-booking)                                     | Find adjacent seats, reserve a group and see how the API handles competing requests.          | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/seatline-booking/)                          |
| [Frostline](https://github.com/Anhvu1107/frostline-monitor)                                   | Simulate temperature changes and see when a room enters or recovers from an alert.            | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/frostline-monitor/)                         |
| [Tracepath](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/tracepath-planner) | Adjust an estimate and trace the dependencies that move the release date.                     | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/tracepath-planner/) |
| [Clearsheet](https://github.com/Anhvu1107/clearsheet-reconcile)                               | Import payments, match unique references and review ambiguous amounts manually.               | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/clearsheet-reconcile/)                      |
| [Switchyard](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/switchyard-flags) | Preview a cohort of 200 users, publish a rule and restore its previous value.                 | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/switchyard-flags/)  |
| [Lotwise](https://github.com/Anhvu1107/lotwise-inventory)                                     | Split an order across lots in expiry order and protect the ledger against partial deductions. | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/lotwise-inventory/)                         |
| [Shiftweave](https://github.com/Anhvu1107/shiftweave-roster)                                  | Build a weekly roster while enforcing rest periods, daily coverage and hour limits.           | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/shiftweave-roster/)                         |
| [Inkpair](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/inkpair-studio)      | Compare foreground and background colors, adjust the text for readability and export CSS.     | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/inkpair-studio/)    |
| [Floorvote](https://github.com/Anhvu1107/fullstack-showcase/tree/main/apps/floorvote-ranked)  | Cast a sample ballot and replay each round as votes transfer between topics.                  | [Live app](https://anhvu-fullstack.chatgpt-busi-6836.chatgpt.site/apps/floorvote-ranked/)  |

The offline gallery uses static HTML and CSS. GitHub Pages routes existing portfolio and project links to the live deployment. JavaScript filters the cards by area of work. Open `index.html` directly or serve it with a static HTTP server.

## Run the standalone workspaces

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

## Local accounts and benchmarks

Activate `admin` with the private one-time code printed on first startup. Use **Team** to invite an Editor or Viewer and inspect activity. Each connected app enforces its own role checks. These local account instructions apply to the Fastify builds. The published portfolio uses managed sign-in and per-project permissions.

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
