import { GL, GB } from "../../styles";
import { LikertRow } from "../RatingRows";
import { CORE_QUESTIONS } from "../../constants";

export default function Step4CoreRatings({ cR, setCR }) {
  const upd = (idx, v) => setCR((a) => { const n = [...a]; n[idx] = v; return n; });

  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        {["1 — Strongly Disagree", "2 — Disagree", "3 — Agree", "4 — Strongly Agree"].map((l, i) => (
          <span key={i} style={{
            fontSize: 11.5, padding: "3px 10px", borderRadius: 6, fontWeight: 600,
            background: ["#fef0ee","#fef6ec","#eef5fb","#eef7f2"][i],
            color:      ["#c0392b","#d35400","#2980b9","#1a6b3c"][i],
            border:     `1px solid ${["#f5c6c0","#f5d9b0","#aacde8","#a8d5b8"][i]}`,
          }}>{l}</span>
        ))}
      </div>
      <div style={{ background: GL, borderRadius: 8, padding: "10px 14px", marginBottom: 4, border: `1px solid ${GB}` }}>
        <span style={{ fontSize: 12.5, color: "#4a6357" }}>All 10 items are required to proceed.</span>
      </div>
      {CORE_QUESTIONS.map((q, i) => (
        <LikertRow key={i} idx={i} q={q} val={cR[i]} onChange={upd} />
      ))}
    </>
  );
}