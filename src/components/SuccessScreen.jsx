import { G, GL, GB } from "../styles";

export default function SuccessScreen({ subId }) {
  return (
    <div style={{
      minHeight: "100vh", background: "#f5f8f6",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: "44px 36px",
        maxWidth: 460, width: "100%", textAlign: "center",
        boxShadow: "0 4px 40px rgba(26,107,60,0.10)",
      }}>
        <div style={{
          width: 72, height: 72, background: GL, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", border: `2px solid ${GB}`,
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke={G} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 style={{ color: "#1a1a1a", fontSize: 22, margin: "0 0 8px", fontWeight: 700 }}>
          Thank you for your response!
        </h2>
        <p style={{ color: "#6a7f78", fontSize: 14, margin: "0 0 28px", lineHeight: 1.6 }}>
          Your survey has been submitted successfully. Please check your email for confirmation.
        </p>
        <div style={{ background: GL, borderRadius: 12, padding: "16px 20px", marginBottom: 20, border: `1px solid ${GB}` }}>
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "#94a89e", textTransform: "uppercase", letterSpacing: 0.6, fontWeight: 600 }}>
            Submission ID
          </p>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: G, fontFamily: "monospace", letterSpacing: 1 }}>
            {subId}
          </p>
        </div>
        <p style={{ fontSize: 13, color: "#94a89e", margin: 0, lineHeight: 1.6 }}>
          Present this ID to the <strong style={{ color: "#2a2a2a" }}>Student Affairs Office (SAO)</strong> for validation and clearance.
        </p>
      </div>
    </div>
  );
}