"use client";
import { useState } from "react";

const P = {
  top: [240, 52],
  left: [74, 150],
  right: [406, 150],
  bottom: [240, 248],
};

export default function CycleDemo() {
  const [mode, setMode] = useState("cool");
  const cool = mode === "cool";
  const order = cool
    ? ["top", "left", "bottom", "right"]
    : ["top", "right", "bottom", "left"];
  const pts = order.map((k) => P[k]);
  const loop = `M${pts[0].join(" ")} L${pts[1].join(" ")} L${pts[2].join(" ")} L${pts[3].join(" ")} Z`;
  const colors = ["#ff5a4d", "#ff5a4d", "#4aa8ff", "#4aa8ff"];
  const node = (k, label, sub, stroke) => (
    <g key={k}>
      <rect
        x={P[k][0] - 64}
        y={P[k][1] - 22}
        width="128"
        height="44"
        rx="9"
        className="cnode"
        style={{ stroke }}
      />
      <text x={P[k][0]} y={P[k][1] - 2} textAnchor="middle" className="cl">
        {label}
      </text>
      <text x={P[k][0]} y={P[k][1] + 14} textAnchor="middle" className="cs">
        {sub}
      </text>
    </g>
  );
  return (
    <div className="demo">
      <div className="toggle" role="group" aria-label="Heat pump mode">
        <button
          className={cool ? "on sun" : ""}
          aria-pressed={cool}
          onClick={() => setMode("cool")}
        >
          Cooling mode
        </button>
        <button
          className={!cool ? "on sun" : ""}
          aria-pressed={!cool}
          onClick={() => setMode("heat")}
        >
          Heating mode
        </button>
      </div>
      <svg
        key={mode}
        viewBox="0 0 480 300"
        role="img"
        aria-label="Heat pump refrigerant cycle"
      >
        {pts.map((p, i) => {
          const q = pts[(i + 1) % 4];
          return (
            <line
              key={i}
              x1={p[0]}
              y1={p[1]}
              x2={q[0]}
              y2={q[1]}
              stroke={colors[i]}
              strokeWidth="6"
              opacity=".35"
            />
          );
        })}
        {pts.map((p, i) => {
          const q = pts[(i + 1) % 4];
          return (
            <line
              key={`f${i}`}
              x1={p[0]}
              y1={p[1]}
              x2={q[0]}
              y2={q[1]}
              stroke={colors[i]}
              strokeWidth="6"
              className="flowline"
            />
          );
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} r="5" fill="#fff">
            <animateMotion
              dur="6s"
              begin={`-${i}s`}
              repeatCount="indefinite"
              path={loop}
            />
          </circle>
        ))}
        {node("top", "Compressor", "squeezes the gas", "#ffd23f")}
        {node("bottom", "Expansion valve", "drops the pressure", "#cfd8e3")}
        {node(
          "left",
          "Outdoor coil",
          cool ? "condenser: releases heat" : "evaporator: absorbs heat",
          cool ? "#ff5a4d" : "#4aa8ff",
        )}
        {node(
          "right",
          "Indoor coil",
          cool ? "evaporator: absorbs heat" : "condenser: releases heat",
          cool ? "#4aa8ff" : "#ff5a4d",
        )}
      </svg>
      <div className="info" aria-live="polite">
        <p className="status">{cool ? "Cooling mode" : "Heating mode"}</p>
        <p>
          {cool
            ? "The indoor coil is the evaporator. Low-pressure refrigerant absorbs heat from your home's air, and the outdoor coil releases that heat outside."
            : "The reversing valve flips the flow, so the coils swap roles. The outdoor coil absorbs heat and the indoor coil releases it into your home."}
        </p>
      </div>
    </div>
  );
}
