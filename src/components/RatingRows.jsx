import { useState } from "react";
import { G } from "../styles";
import { LIKERT_LABELS } from "../constants";

export function LikertRow({ idx, q, val, onChange }) {
  const colors  = ["#e74c3c", "#e67e22", "#2980b9", "#1a6b3c"];
  const bgs     = ["#fef0ee", "#fef6ec", "#eef5fb", "#eef7f2"];
  const borders = ["#f5c6c0", "#f5d9b0", "#aacde8", "#a8d5b8"];

  return (
    <div style={{ padding: "16px 0", borderBottom: "1px solid #f0f0f0" }}>
      <p style={{ margin: "0 0 12px", fontSize: 14, color: "#2a2a2a", lineHeight: 1.55 }}>
        <span style={{ color: G, fontWeight: 700, marginRight: 6, fontSize: 13 }}>{idx + 1}.</span>
        {q}
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            onClick={() => onChange(idx, n)}
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              fontSize: 13,
              cursor: "pointer",
              transition: "all .15s",
              fontWeight: val === n ? 600 : 400,
              border: `1.5px solid ${val === n ? colors[n - 1] : "#d8e8e0"}`,
              background: val === n ? bgs[n - 1] : "#fff",
              color: val === n ? colors[n - 1] : "#6a7f78",
            }}
          >
            {n} — {LIKERT_LABELS[n - 1]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StarRow({ idx, q, val, onChange }) {
  const [hov, setHov] = useState(0);
  const labels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];
  const active = hov || val;

  return (
    <div style={{ padding: "14px 0", borderBottom: "1px solid #f0f0f0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <p style={{ margin: 0, fontSize: 13.5, color: "#2a2a2a", lineHeight: 1.5, flex: 1, paddingRight: 12 }}>
          <span style={{ color: G, fontWeight: 700, marginRight: 6, fontSize: 12.5 }}>{idx + 1}.</span>
          {q}
        </p>
        <span style={{
          fontSize: 12, color: active > 0 ? "#b07d00" : "#bbb",
          fontWeight: 600, whiteSpace: "nowrap", marginTop: 2, minWidth: 64, textAlign: "right",
        }}>
          {active > 0 ? labels[active] : ""}
        </span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onMouseEnter={() => setHov(n)}
            onMouseLeave={() => setHov(0)}
            onClick={() => onChange(idx, n)}
            style={{
              background: "none", border: "none", cursor: "pointer", padding: 2,
              fontSize: 22, color: n <= active ? "#d4a017" : "#dde5e0",
              transition: "transform .12s, color .15s",
              transform: n <= active ? "scale(1.15)" : "scale(1)",
            }}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}