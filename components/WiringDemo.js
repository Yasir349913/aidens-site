"use client";
import { useState } from "react";
import { systems } from "../data/systems";

export default function WiringDemo() {
  const [key, setKey] = useState("furnace");
  const [mode, setMode] = useState("cool");
  const [sel, setSel] = useState("R");
  const sys = systems[key];
  const m = sys.modes.find((x) => x.id === mode) || sys.modes[0];
  const n = sys.terminals.length;
  const len = sys.bottom.length;
  const tx = (i) => 70 + i * (340 / (n - 1));
  const bx = (i) => 70 + i * (340 / (len - 1));
  const active = sys.terminals.find((t) => t.id === sel) || sys.terminals[0];
  const live = (id) => m.on.includes(id);
  const switchSystem = (k) => {
    setKey(k);
    setMode("cool");
    setSel("R");
  };

  return (
    <div className="demo">
      <div className="toggle" role="tablist" aria-label="System type">
        {Object.entries(systems).map(([k, s]) => (
          <button
            key={k}
            role="tab"
            aria-selected={key === k}
            className={key === k ? "on" : ""}
            onClick={() => switchSystem(k)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="toggle modes" role="group" aria-label="Thermostat mode">
        {sys.modes.map((x) => (
          <button
            key={x.id}
            aria-pressed={mode === x.id}
            className={mode === x.id ? "on sun" : ""}
            onClick={() => setMode(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 480 330"
        role="img"
        aria-label={`${sys.label} thermostat wiring`}
      >
        <rect x="20" y="8" width="440" height="92" rx="10" className="box" />
        <text x="36" y="32" className="boxlabel">
          {sys.topName}
        </text>
        <rect x="20" y="230" width="440" height="92" rx="10" className="box" />
        <text x="36" y="312" className="boxlabel">
          {sys.bottomName}
        </text>
        {sys.terminals.map((t, i) => {
          const x1 = tx(i),
            x2 = bx(sys.bottom.indexOf(t.to));
          const d = `M${x1} 94 C${x1} 170, ${x2} 160, ${x2} 236`;
          return (
            <g key={t.id}>
              <path d={d} stroke={t.color} className="wire" fill="none" />
              {live(t.id) && (
                <path
                  d={d}
                  stroke={t.color}
                  className="wire flow"
                  fill="none"
                />
              )}
            </g>
          );
        })}
        {sys.terminals.map((t, i) => (
          <g
            key={t.id}
            tabIndex={0}
            role="button"
            aria-label={`Terminal ${t.id}`}
            className={`term${sel === t.id ? " sel" : ""}${live(t.id) ? " live" : ""}`}
            onClick={() => setSel(t.id)}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") && setSel(t.id)
            }
          >
            <circle cx={tx(i)} cy="72" r="19" style={{ "--c": t.color }} />
            <text x={tx(i)} y="77" textAnchor="middle">
              {t.id}
            </text>
          </g>
        ))}
        {sys.bottom.map((b, i) => {
          const t = sys.terminals.find((x) => x.to === b);
          return (
            <g key={b} className={`pin${t && live(t.id) ? " live" : ""}`}>
              <circle
                cx={bx(i)}
                cy="258"
                r="19"
                style={{ "--c": t ? t.color : "#fff" }}
              />
              <text x={bx(i)} y="263" textAnchor="middle">
                {b}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="info" aria-live="polite">
        <p className="status">{m.status}</p>
        <h3>{active.name}</h3>
        <p>{active.text}</p>
      </div>
    </div>
  );
}
