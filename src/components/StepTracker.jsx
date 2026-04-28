import { G } from "../styles";
import { STEPS, TOTAL_STEPS } from "../constants";

export default function StepTracker({ step }) {
  const prog = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "18px 20px 0", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 0, minWidth: "max-content" }}>
          {STEPS.slice(1).map((s, i) => {
            const idx = i + 1;
            const isDone   = idx < step;
            const isActive = idx === step;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700,
                    background: isDone ? G : isActive ? "#fff" : "rgba(255,255,255,0.25)",
                    color: isDone ? "#fff" : isActive ? G : "rgba(255,255,255,0.55)",
                    border: isActive ? "2px solid #fff" : "2px solid transparent",
                    transition: "all .3s",
                  }}>
                    {isDone ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : idx}
                  </div>
                  <span style={{
                    fontSize: 10, whiteSpace: "nowrap", fontWeight: isActive ? 600 : 400,
                    color: isActive ? "#fff" : isDone ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.45)",
                  }}>
                    {s.short}
                  </span>
                </div>
                {i < STEPS.length - 2 && (
                  <div style={{
                    width: 28, height: 1, margin: "0 4px", marginBottom: 16,
                    background: isDone ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                  }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}