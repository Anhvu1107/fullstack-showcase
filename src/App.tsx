import type { Props } from "./main";

import { useState } from "react";
import {
  ToggleRight,
  Radio,
  History,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import { evaluate, type Flag } from "./domain";
function Editor({ flag, send }: { flag: Flag; send: Props["send"] }) {
  const [draft, edit] = useState(flag);
  const [key, set] = useState("guest-19");
  const decision = evaluate(draft, key.trim());
  const preview = Array.from(
    { length: 200 },
    (_, i) => evaluate(draft, "guest-" + i).enabled,
  );
  return (
    <div className="stack">
      <section className="panel stack">
        <div className="spread">
          <h2>{draft.key}</h2>
          <button
            role="switch"
            aria-label="Enable flag"
            aria-checked={draft.enabled}
            onClick={() => edit({ ...draft, enabled: !draft.enabled })}
          >
            {draft.enabled ? "On" : "Off"} <i />
          </button>
        </div>
        <hr />
        <div className="spread">
          <label htmlFor="rollout">Target rollout</label>
          <strong>{draft.percent}%</strong>
        </div>
        <input
          id="rollout"
          type="range"
          min="0"
          max="100"
          value={draft.percent}
          onChange={(e) => edit({ ...draft, percent: +e.target.value })}
        />
        <div className="cohort" aria-label="Sample exposure">
          {preview.map((on, i) => (
            <button
              aria-pressed={on}
              aria-label={"Inspect guest " + i}
              title={"guest-" + i}
              key={i}
              onClick={() => set("guest-" + i)}
            />
          ))}
        </div>
        <div className="spread">
          <small>
            {preview.filter(Boolean).length} of 200 sample users enabled
          </small>
          <button
            className="primary"
            onClick={() => send({ type: "publish", flag: draft })}
          >
            Publish changes <ArrowUpRight />
          </button>
        </div>
      </section>
      <section className="panel stack">
        <h3 className="row">
          <SlidersHorizontal size={18} />
          Evaluate draft
        </h3>
        <div className="row">
          <input
            aria-label="User key"
            maxLength={128}
            value={key}
            onChange={(e) => set(e.target.value)}
          />
          {key.trim() ? (
            <>
              <code>Bucket {decision.bucket} / 10000</code>
              <span className="pill">
                {decision.enabled ? "Enabled" : "Disabled"}
              </span>
            </>
          ) : (
            <small>Enter a user key</small>
          )}
        </div>
      </section>
    </div>
  );
}
export default function App({ state, send }: Props) {
  const [index, choose] = useState(0);
  const active = state.flags[index];
  return (
    <main className="stack">
      <header className="spread">
        <div className="brand">
          <ToggleRight />
          Switchyard
        </div>
        <span className="pill">
          <Radio size={15} /> Sandbox
        </span>
      </header>
      <div className="intro">
        <p className="kicker">Delivery / Web client</p>
        <h1>Feature flags</h1>
      </div>
      <div className="layout">
        <aside className="stack">
          <p className="kicker">Published rules</p>
          {state.flags.map((f, i) => (
            <button
              key={f.key}
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              <span>{f.key}</span>
              <small>{f.enabled ? f.percent + "%" : "Off"}</small>
            </button>
          ))}
          <hr />
          <h3 className="row">
            <History size={17} />
            Previous values
          </h3>
          {!state.changes.length && (
            <small>Publish a change to create a restore point.</small>
          )}
          {state.changes.map(({ version, flag }) => (
            <button
              key={version}
              title="Restore this version"
              onClick={() => send({ type: "publish", flag })}
            >
              Restore {flag.key} · {flag.enabled ? flag.percent + "%" : "Off"}
            </button>
          ))}
        </aside>
        <Editor key={JSON.stringify(active)} flag={active} send={send} />
      </div>
    </main>
  );
}
