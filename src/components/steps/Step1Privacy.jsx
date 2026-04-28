import { G, GL, GB } from "../../styles";

export default function Step1Privacy({ onNext }) {
  return (
    <>
      <div style={{
        height: 180, overflowY: "auto", background: GL, borderRadius: 12,
        padding: "18px 20px", fontSize: 13.5, lineHeight: 1.8,
        color: "#3a3a3a", marginBottom: 24, border: `1px solid ${GB}`,
      }}>
        <p style={{ margin: "0 0 12px", fontWeight: 700, color: G, fontSize: 14 }}>
          Data Privacy Agreement
        </p>
        <p style={{ margin: "0 0 10px" }}>
          This survey is conducted solely for research and evaluation purposes. All information will
          be kept confidential in accordance with applicable data privacy laws, including{" "}
          <strong>Republic Act No. 10173</strong>.
        </p>
        <p style={{ margin: "0 0 10px" }}>
          By proceeding, I grant my voluntary consent to{" "}
          <strong>Manuel V. Gallego Foundation Colleges – Guidance Services Unit (MVGFC-GSU)</strong>{" "}
          to collect and use my personal information for:
        </p>
        <ul style={{ paddingLeft: 20, margin: "0 0 10px", color: "#4a4a4a" }}>
          <li style={{ marginBottom: 4 }}>Providing guidance and counseling services</li>
          <li style={{ marginBottom: 4 }}>Academic advising and support</li>
          <li style={{ marginBottom: 4 }}>Research and statistical analysis</li>
          <li style={{ marginBottom: 4 }}>Sharing relevant results with faculty for appropriate interventions</li>
          <li style={{ marginBottom: 4 }}>Contacting me for verification and updates</li>
        </ul>
        <p style={{ margin: 0 }}>
          Records will be retained for <strong>seven (7) years</strong>. I retain the right to
          access, correct, or withdraw consent for the processing of my personal data.
        </p>
      </div>
      <button
        onClick={onNext}
        style={{
          width: "100%", padding: 14, background: G, color: "#fff",
          border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
        }}
      >
        I Agree & Continue →
      </button>
    </>
  );
}