import { GL, GB } from "../../styles";
import { StarRow } from "../RatingRows";
import { SERVICE_QUESTIONS } from "../../constants";

export default function Step7Services2({ sR, setSR }) {
  const upd = (idx, v) => setSR((a) => { const n = [...a]; n[idx] = v; return n; });
  return (
    <>
      <div style={{ background: GL, borderRadius: 8, padding: "10px 14px", marginBottom: 4, border: `1px solid ${GB}` }}>
        <span style={{ fontSize: 12.5, color: "#4a6357" }}>Continuing service ratings — items 14 to 25.</span>
      </div>
      {SERVICE_QUESTIONS.slice(13).map((q, i) => (
        <StarRow key={i + 13} idx={i + 13} q={q} val={sR[i + 13]} onChange={upd} />
      ))}
    </>
  );
}