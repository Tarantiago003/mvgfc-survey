import { G, GL, GB } from "../../styles";

export default function Step0Welcome({ onNext }) {
  return (
    <>
      <div style={{ textAlign: "center", padding: "32px 0 28px" }}>
        <div style={{
          width: 64, height: 64, background: G, borderRadius: 16,
          display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
        }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a", margin: "0 0 6px" }}>
          Student Services Survey
        </h1>
        <p style={{ color: "#6a7f78", fontSize: 14, margin: "0 0 24px" }}>
          Manuel V. Gallego Foundation Colleges · AY 2025–2026
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginBottom: 12 }}>
          {[["~10 min", "Completion Time"], ["9", "Sections"], ["Confidential", "All Responses"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: G }}>{v}</div>
              <div style={{ fontSize: 11, color: "#94a89e", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height: 1, background: "#f0f0f0", marginBottom: 24 }} />
      <p style={{ fontSize: 14, color: "#4a4a4a", lineHeight: 1.75, margin: "0 0 24px" }}>
        Please take a moment to complete this survey. Your honest feedback helps us improve our
        student services and overall learning experience. After submission,{" "}
        <strong>check your email</strong> and present the{" "}
        <strong>Submission ID</strong> to the SAO for validation and clearance.
      </p>
      <button
        onClick={onNext}
        style={{
          width: "100%", padding: 14, background: G, color: "#fff",
          border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
          cursor: "pointer", letterSpacing: 0.3,
        }}
      >
        Begin Survey →
      </button>
    </>
  );
}