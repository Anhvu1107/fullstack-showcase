# Anhvu1107

Ten standalone TypeScript applications. Each repository includes a React UI, a Fastify server, a private SQLite database and its own test suite.

[Explore the product directory](https://anhvu1107.github.io/fullstack-showcase/) · [Tiếng Việt](https://anhvu1107.github.io/fullstack-showcase/vi.html)

Each product has an independent interactive overview, available in English and Vietnamese. All examples use sample data. No account is required to explore.

## Local setup

Open a repository and follow **Run locally** with Node.js 24.2 or newer. Open the primary action on the product overview. Register using **Create account**. Choose a different password from any real service and use sample data. Registered workspaces start independently. Each repository can run without the rest of this directory.

| Product | Overview | Port | Description |
| --- | --- | ---: | --- |
| [Seatline](https://github.com/Anhvu1107/seatline-booking) | [Preview](https://anhvu1107.github.io/seatline-booking/) | 4101 | An interactive cinema seat map with contiguous seat search, atomic reservations and cancellation. |
| [Wayline](https://github.com/Anhvu1107/wayline-dispatch) | [Preview](https://anhvu1107.github.io/wayline-dispatch/) | 4102 | A last-mile route planner with an exact round-trip solver, interactive map and saved dispatch plans. |
| [Clearsheet](https://github.com/Anhvu1107/clearsheet-reconcile) | [Preview](https://anhvu1107.github.io/clearsheet-reconcile/) | 4103 | A bank reconciliation workbench with CSV import, conservative matching and manual allocation. |
| [Frostline](https://github.com/Anhvu1107/frostline-monitor) | [Preview](https://anhvu1107.github.io/frostline-monitor/) | 4104 | A cold-chain dashboard with sensor ingestion, threshold hysteresis and incident acknowledgment. |
| [Shiftweave](https://github.com/Anhvu1107/shiftweave-roster) | [Preview](https://anhvu1107.github.io/shiftweave-roster/) | 4105 | A weekly staff scheduler with shift coverage, rest constraints, automatic assignment and CSV export. |
| [Switchyard](https://github.com/Anhvu1107/switchyard-flags) | [Preview](https://anhvu1107.github.io/switchyard-flags/) | 4106 | A feature flag console with deterministic rollouts, cohort previews and an evaluation API. |
| [Lotwise](https://github.com/Anhvu1107/lotwise-inventory) | [Preview](https://anhvu1107.github.io/lotwise-inventory/) | 4107 | A perishable inventory system with lot traceability, expiry-aware fulfillment and a stock ledger. |
| [Inkpair](https://github.com/Anhvu1107/inkpair-studio) | [Preview](https://anhvu1107.github.io/inkpair-studio/) | 4108 | A color token studio with live contrast analysis, accessible color suggestions and CSS export. |
| [Floorvote](https://github.com/Anhvu1107/floorvote-ranked) | [Preview](https://anhvu1107.github.io/floorvote-ranked/) | 4109 | An interactive ranked-choice ballot with instant-runoff counting, round replay and live results. |
| [Tracepath](https://github.com/Anhvu1107/tracepath-planner) | [Preview](https://anhvu1107.github.io/tracepath-planner/) | 4110 | A dependency-aware Gantt planner with cycle detection, critical path analysis and schedule slack. |

[Local load tests](docs/LOAD.md) · [Vietnamese directory](vi.html)

This repository contains the directory. GitHub Pages links directly to the ten public overviews. Account creation, sign-in and persistent storage run on the local servers. The directory at port 4100 opens the corresponding local product overviews.
