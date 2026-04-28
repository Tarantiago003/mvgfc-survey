import { GL, GB } from "../../styles";
import { StarRow } from "../RatingRows";
import { SERVICE_QUESTIONS } from "../../constants";

export default function Step6Services1({ sR, setSR }) {
  const upd = (idx, v) => setSR((a) => { const n = [...a]; n[idx] = v; return n; });
  return (
    <>
      <div style={{ background: GL, borderRadius: 8, padding: "10px 14px", marginBottom: 4, border: `1px solid ${GB}` }}>
        <span style={{ fontSize: 12.5, color: "#4a6357" }}>Rate each service from 1 star (lowest) to 5 stars (highest).</span>
      </div>
      {SERVICE_QUESTIONS.slice(0, 13).map((q, i) => (
        <StarRow key={i} idx={i} q={q} val={sR[i]} onChange={upd} />
      ))}
    </>
  );
}