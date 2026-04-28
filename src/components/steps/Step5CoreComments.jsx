import { G } from "../../styles";
import { iStyle, focusStyle, blurStyle } from "../../styles";
import { CORE_QUESTIONS } from "../../constants";

export default function Step5CoreComments({ cC, setCC }) {
  const upd = (idx, v) => setCC((a) => { const n = [...a]; n[idx] = v; return n; });

  return (
    <>
      <p style={{ fontSize: 13.5, color: "#6a7f78", margin: "0 0 20px", lineHeight: 1.65 }}>
        All fields are optional. If you have a specific remark per question, write it below.
      </p>
      {CORE_QUESTIONS.map((q, i) => (
        <div key={i} style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, color: "#2a2a2a", marginBottom: 6, lineHeight: 1.5 }}>
            <span style={{ color: G, fontWeight: 700, marginRight: 5 }}>Q{i + 1}.</span>{q}
          </label>
          <textarea
            value={cC[i]}
            onChange={(e) => upd(i, e.target.value)}
            rows={2}
            placeholder="Your comment (optional)..."
            style={{ ...iStyle, resize: "vertical", fontSize: 13 }}
            onFocus={(e) => { e.target.style.borderColor = focusStyle.borderColor; e.target.style.boxShadow = focusStyle.boxShadow; }}
            onBlur={(e)  => { e.target.style.borderColor = blurStyle.borderColor;  e.target.style.boxShadow = blurStyle.boxShadow; }}
          />
        </div>
      ))}
    </>
  );
}