# Access and performance across ten apps

These are historical measurements from before email registration was added. Results come from local Fastify processes with file-backed SQLite and synthetic data. Click a project for its exact workload, reproducible commands and raw JSON.

**460,584 measured requests** included 440,537 HTTP 200 responses, 16,297 expected 401/403 responses and 3,750 expected version conflicts. All checks passed. The applications committed 6,444 changes across 20 isolated databases.

| Application | Read req/s | Read p95 ms | Read p99 ms | Mixed req/s | Mixed p95 ms | Multi-account requests | Multi-account writes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Seatline](https://github.com/Anhvu1107/seatline-booking/blob/main/docs/LOAD.md) | 10,985.1 | 13.5 | 21.85 | 4,823.49 | 2.14 | 21,744 | 115 |
| [Wayline](https://github.com/Anhvu1107/wayline-dispatch/blob/main/docs/LOAD.md) | 11,365.57 | 13.76 | 22.4 | 3,765.9 | 2.63 | 22,056 | 116 |
| [Clearsheet](https://github.com/Anhvu1107/clearsheet-reconcile/blob/main/docs/LOAD.md) | 10,308.83 | 15.78 | 23.32 | 4,855.9 | 2.13 | 23,616 | 124 |
| [Frostline](https://github.com/Anhvu1107/frostline-monitor/blob/main/docs/LOAD.md) | 9,862.29 | 14.76 | 25.82 | 4,624.69 | 2.13 | 22,296 | 118 |
| [Shiftweave](https://github.com/Anhvu1107/shiftweave-roster/blob/main/docs/LOAD.md) | 10,821.02 | 14.35 | 22.83 | 5,056.98 | 1.92 | 22,152 | 117 |
| [Switchyard](https://github.com/Anhvu1107/switchyard-flags/blob/main/docs/LOAD.md) | 11,027.31 | 14.67 | 23.98 | 4,909.34 | 2.05 | 24,240 | 127 |
| [Lotwise](https://github.com/Anhvu1107/lotwise-inventory/blob/main/docs/LOAD.md) | 10,084.91 | 15.49 | 25.37 | 1,978.26 | 5.91 | 22,536 | 118 |
| [Inkpair](https://github.com/Anhvu1107/inkpair-studio/blob/main/docs/LOAD.md) | 10,758.78 | 13.8 | 24.11 | 5,127.24 | 1.95 | 23,256 | 123 |
| [Floorvote](https://github.com/Anhvu1107/floorvote-ranked/blob/main/docs/LOAD.md) | 10,513.06 | 14.16 | 23 | 4,104.19 | 2.4 | 22,920 | 121 |
| [Tracepath](https://github.com/Anhvu1107/tracepath-planner/blob/main/docs/LOAD.md) | 10,412.03 | 13.8 | 22.99 | 4,756.59 | 2.1 | 21,768 | 115 |

## Reading the table

- **Read** shows the 10,000-request burst at up to 128 in-flight requests from a single Viewer session. State and report reads alternate. Short local runs vary with CPU load.
- **Mixed** measures 500 batches of nine reads and one write. The driver compares the persisted state and report to the command sequence.
- **Multi-account** covers three ten-second windows with 24 sessions. A separate Admin disables and re-enables one Viewer. Its old session must remain invalid.
- The total includes the other measured cases in each linked report. Beyond the table, each application also ran 16-way and 64-way reads, 1,000 access denials and 25 contested writes with 16 contenders each. Warm-up, setup and control requests are excluded.

The ten apps were exercised individually. This is a reproducible local integration benchmark. It does not predict Internet latency, peak production capacity, password hashing throughput or sustained availability.

## Reproduce

Open a repository from the table. Install Node.js 24.2 or later and run npm ci at its root. Run npm run test:smoke, npm run test:load or npm run test:steady to start its loopback service and temporary database. Each product documents its account and role setup in docs/ACCESS.md. These measurements cover the local server. Repeat the test on the target hardware before comparing results with the current version.

[Back to the index](../README.md)
