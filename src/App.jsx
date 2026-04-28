import { useState } from "react";
import { G, GL, GB, cardStyle } from "./styles";
import { STEPS, TOTAL_STEPS } from "./constants";
import StepTracker    from "./components/StepTracker";
import SuccessScreen  from "./components/SuccessScreen";
import Step0Welcome   from "./components/steps/Step0Welcome";
import Step1Privacy   from "./components/steps/Step1Privacy";
import Step2Profile1  from "./components/steps/Step2Profile1";
import Step3Profile2  from "./components/steps/Step3Profile2";
import Step4CoreRatings     from "./components/steps/Step4CoreRatings";
import Step5CoreComments    from "./components/steps/Step5CoreComments";
import Step6Services1       from "./components/steps/Step6Services1";
import Step7Services2       from "./components/steps/Step7Services2";
import Step8ServiceComments from "./components/steps/Step8ServiceComments";
import Step9Final           from "./components/steps/Step9Final";

export default function App() {
  const [step, setStep]   = useState(0);
  const [done, setDone]   = useState(false);
  const [subId, setSubId] = useState("");

  const [P, setP] = useState({
    lastName: "", firstName: "", mi: "", age: "", course: "",
    lengthOfStay: "", gender: "", email: "", studentId: "",
    birthday: "", address: "", religion: "", civilStatus: "",
  });
  const sp = (k, v) => setP((p) => ({ ...p, [k]: v }));

  const [cR, setCR] = useState(Array(10).fill(0));
  const [cC, setCC] = useState(Array(10).fill(""));
  const [sR, setSR] = useState(Array(25).fill(0));
  const [sC, setSC] = useState(Array(25).fill(""));

  const [keep,    setKeep]    = useState("");
  const [improve, setImprove] = useState("");
  const [lName,   setLName]   = useState("");
  const [lDept,   setLDept]   = useState("");
  const [sscInst, setSscInst] = useState("");
  const [noms,    setNoms]    = useState("");

  const canNext = () => {
    if (step === 2) return P.lastName && P.firstName && P.age && P.course && P.lengthOfStay && P.gender;
    if (step === 3) return P.email && P.studentId && P.birthday && P.religion && P.civilStatus;
    if (step === 4) return cR.every((r) => r > 0);
    return true;
  };

  const next = () => { if (canNext()) { setStep((s) => s + 1); window.scrollTo && window.scrollTo(0, 0); } };
  const back = () => { setStep((s) => s - 1); window.scrollTo && window.scrollTo(0, 0); };
  const handleDone = (id) => { setSubId(id); setDone(true); };

  const prog = Math.round((step / TOTAL_STEPS) * 100);

  if (done) return <SuccessScreen subId={subId} />;

  const stepComponents = [
    <Step0Welcome onNext={next} />,
    <Step1Privacy onNext={next} />,
    <Step2Profile1 P={P} sp={sp} />,
    <Step3Profile2 P={P} sp={sp} />,
    <Step4CoreRatings cR={cR} setCR={setCR} />,
    <Step5CoreComments cC={cC} setCC={setCC} />,
    <Step6Services1 sR={sR} setSR={setSR} />,
    <Step7Services2 sR={sR} setSR={setSR} />,
    <Step8ServiceComments sC={sC} setSC={setSC} />,
    <Step9Final
      P={P} cR={cR} cC={cC} sR={sR} sC={sC}
      keep={keep} setKeep={setKeep}
      improve={improve} setImprove={setImprove}
      lName={lName} setLName={setLName}
      lDept={lDept} setLDept={setLDept}
      sscInst={sscInst} setSscInst={setSscInst}
      noms={noms} setNoms={setNoms}
      onDone={handleDone}
    />,
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f5f8f6", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>

      {/* Header bar */}
      <div style={{ background: G }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, background: "rgba(255,255,255,0.18)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 13.5, fontWeight: 600, letterSpacing: 0.2 }}>
              MVGFC · Guidance Services
            </span>
          </div>
          {step > 0 && (
            <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 12 }}>{step} of {TOTAL_STEPS}</span>
          )}
        </div>

        {/* Progress line */}
        {step > 0 && (
          <div style={{ height: 3, background: "rgba(255,255,255,0.15)" }}>
            <div style={{ height: "100%", width: `${prog}%`, background: "rgba(255,255,255,0.75)", transition: "width .5s cubic-bezier(.22,1,.36,1)" }} />
          </div>
        )}
      </div>

      {/* Step tracker */}
      {step > 0 && <StepTracker step={step} />}

      {/* Main card */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: 20 }}>
        <div style={cardStyle}>
          {step > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700, color: "#1a1a1a" }}>
                {STEPS[step].title}
              </h2>
              <div style={{ height: 2, width: 36, background: G, borderRadius: 2, marginTop: 8 }} />
            </div>
          )}
          {stepComponents[step]}
        </div>

        {/* Navigation */}
        {step > 1 && step <= TOTAL_STEPS && (
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <button onClick={back} style={{
              flex: "0 0 auto", padding: "11px 22px",
              background: "#fff", color: "#4a6357",
              border: "1.5px solid #d8e8e0", borderRadius: 10,
              fontSize: 14, cursor: "pointer", fontWeight: 500,
            }}>
              ← Back
            </button>
            {step < TOTAL_STEPS && (
              <button onClick={next} disabled={!canNext()} style={{
                flex: 1, padding: 11,
                background: canNext() ? G : "#c8d8d0",
                color: "#fff", border: "none", borderRadius: 10,
                fontSize: 14, fontWeight: 600,
                cursor: canNext() ? "pointer" : "not-allowed",
                transition: "background .2s", letterSpacing: 0.2,
              }}>
                {canNext() ? "Continue →" : "Complete all required fields to continue"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}