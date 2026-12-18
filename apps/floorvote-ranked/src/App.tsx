import { useCanEdit } from "../../../shared/AccountPanel";
import type { Props } from "./main";

import { useState } from "react";
import {
  Vote,
  ArrowUp,
  ArrowDown,
  Send,
  ChartNoAxesColumn,
  Check,
} from "lucide-react";
import { transfers, titles, report } from "./domain";
const colors = ["#2e5db2", "#e9784a", "#438468", "#9566c1"];
export default function App({ state, send }: Props) {
  const readOnly = !useCanEdit();
  const [rank, set] = useState([0, 1, 2, 3]),
    [step, go] = useState(0),
    [voted, done] = useState(false);
  const rounds = report(state);
  const [limit, change] = useState(4);
  const index = Math.min(step, rounds.length - 1);
  const r = rounds[index];
  function move(i: number, to: number) {
    const next = [...rank];
    next.splice(i, 1);
    next.splice(to, 0, rank[i]);
    set(next);
    done(false);
  }
  return (
    <main className="stack">
      <header className="spread">
        <div className="brand">
          <Vote />
          Floorvote
        </div>
        <small>Community poll &nbsp; / &nbsp; Instant runoff</small>
      </header>
      <section className="banner">
        <div>
          <small>MEETUP SERIES &nbsp; / &nbsp; POLL 08</small>
          <h1>What should we explore next?</h1>
        </div>
        <strong>
          {state.ballots.length}
          <small> ballots</small>
        </strong>
      </section>
      <div className="layout">
        <section className="panel stack">
          <h2>Your ranking</h2>
          <small>
            Move your favorite to the top. Each submission adds one sample
            ballot.
          </small>
          <label className="spread">
            Count preferences
            <select
              aria-label="Count preferences"
              value={limit}
              onChange={(e) => {
                change(+e.target.value);
                done(false);
              }}
            >
              {[1, 2, 3, 4].map((n) => (
                <option value={n} key={n}>
                  {n === 4 ? "All four" : "Top " + n}
                </option>
              ))}
            </select>
          </label>
          {rank.map((id, i) => (
            <div
              className={"choice row " + (i >= limit ? "skipped" : "")}
              key={id}
            >
              <b>{i < limit ? i + 1 : "–"}</b>
              <i style={{ background: colors[id] }} />
              <span>{titles[id]}</span>
              <button
                aria-label={"Move " + titles[id] + " up"}
                disabled={!i}
                onClick={() => move(i, i - 1)}
              >
                <ArrowUp />
              </button>
              <button
                aria-label={"Move " + titles[id] + " down"}
                disabled={i === 3}
                onClick={() => move(i, i + 1)}
              >
                <ArrowDown />
              </button>
            </div>
          ))}
          <button
            disabled={readOnly}
            className="primary"
            onClick={async () => {
              if (await send({ type: "vote", ranking: rank.slice(0, limit) })) {
                done(true);
                go(0);
              }
            }}
          >
            <Send />
            Submit ballot
          </button>
          {voted && (
            <span className="row">
              <Check size={16} />
              Ballot counted
            </span>
          )}
        </section>
        <section className="panel stack">
          <div className="spread">
            <h2 className="row">
              <ChartNoAxesColumn /> Vote transfers
            </h2>
            <small>
              {r.active} active · {r.exhausted} exhausted
            </small>
          </div>
          <div className="row">
            {rounds.map((_, i) => (
              <button key={i} aria-pressed={i === index} onClick={() => go(i)}>
                Round {i + 1}
              </button>
            ))}
          </div>
          {titles.map((t, i) => (
            <div key={i} className="bar">
              <div className="spread">
                <b>{t}</b>
                {r.excluded.includes(i) ? (
                  <small>Eliminated</small>
                ) : (
                  <span>
                    {r.counts[i]}{" "}
                    <small>
                      ·{" "}
                      {((100 * r.counts[i]) / Math.max(1, r.active)).toFixed(1)}
                      %
                    </small>
                  </span>
                )}
              </div>
              <div>
                <i
                  style={{
                    background: colors[i],
                    width: (100 * r.counts[i]) / Math.max(1, r.active) + "%",
                  }}
                />
              </div>
            </div>
          ))}
          {index > 0 && (
            <div className="transfer" role="status">
              <b>Transferred from {titles[rounds[index - 1].eliminated!]}</b>
              <div className="row">
                {transfers(rounds, index).map((t) => (
                  <span key={t.name}>
                    {t.name} +{t.gain}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="outcome">
            {r.tie
              ? "Elimination tie · " + r.tie.map((i) => titles[i]).join(" / ")
              : r.winner !== undefined
                ? "Winner · " + titles[r.winner]
                : titles[r.eliminated!] +
                  " drops out. Ballots transfer to the next active choice."}
          </div>
        </section>
      </div>
    </main>
  );
}
