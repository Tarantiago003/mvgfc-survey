import { useState } from "react";
import { G, GL, GB, iStyle, focusStyle, blurStyle } from "../../styles";
import { Inp, Txt, Field } from "../FormFields";
import { INSTITUTES, SCRIPT_URL } from "../../constants";
import SectionDivider from "../SectionDivider";

export default function Step9Final({
  P, cR, cC, sR, sC,
  keep, setKeep, improve, setImprove,
  lName, setLName, lDept, setLDept,
  sscInst, setSscInst, noms, setNoms,
  onDone,
}) {
  const [cert, setCert]     = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!cert) return;
    setLoading(true);
    const id = "SUB-" + Date.now();
    const row = {
      submissionId: id, timestamp: new Date().toISOString(),
      lastName: P.lastName, firstName: P.firstName, middleInitial: P.mi,
      age: P.age, course: P.course, lengthOfStay: P.lengthOfStay, gender: P.gender,
      email: P.email, studentId: P.studentId, birthday: P.birthday, address: P.address,
      religion: P.religion, civilStatus: P.civilStatus,
      ...Object.fromEntries(cR.map((v, i) => [`core_q${i + 1}`, v])),
      ...Object.fromEntries(cC.map((v, i) => [`core_comment${i + 1}`, v])),
      ...Object.fromEntries(sR.map((v, i) => [`svc_q${i + 1}`, v])),
      ...Object.fromEntries(sC.map((v, i) => [`svc_comment${i + 1}`, v])),
      keep, improve, leaderName: lName, leaderDept: lDept,
      sscInstitute: sscInst, nominations: noms,
    };
    try {
      await fetch(SCRIPT_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(row),
      });
    } catch (e) { console.error(e); }
    setLoading(false);
    onDone(id);
  };

  return (
    <>
      <SectionDivider title="Open-Ended Feedback" />
      <Txt label="What is ONE thing the school should KEEP doing?"
        value={keep} onChange={setKeep}
        placeholder="A service, policy, or practice that helped you most this semester..." rows={3} />
      <Txt label="What is ONE thing the school should IMPROVE next semester?"
        value={improve} onChange={setImprove}
        placeholder="Focus on one area for maximum impact..." rows={3} />

      <SectionDivider title="Student Leadership" />
      <p style={{ fontSize: 13, color: "#6a7f78", margin: "-8px 0 16px", lineHeight: 1.65 }}>
        Identify a student who demonstrates strong leadership qualities. Responses are strictly
        confidential and for evaluation purposes only.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <Inp label="Student Leader's Name" value={lName} onChange={setLName} placeholder="Full name" />
        <Inp label="Department / Area"     value={lDept} onChange={setLDept} placeholder="e.g. IICT, IBM" />
      </div>

      <SectionDivider title="Supreme Student Council" />
      <Field label="Which institute should lead the SSC of MVGFC?">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {INSTITUTES.map((inst) => (
            <button key={inst} onClick={() => setSscInst(inst)} style={{
              padding: "9px 20px", borderRadius: 8,
              border: `1.5px solid ${sscInst === inst ? G : "#d8e8e0"}`,
              background: sscInst === inst ? G : "#fff",
              color: sscInst === inst ? "#fff" : "#4a4a4a",
              cursor: "pointer", fontSize: 13,
              fontWeight: sscInst === inst ? 600 : 400,
              transition: "all .15s",
            }}>{inst}</button>
          ))}
        </div>
      </Field>
      <Txt
        label="Nominate at least 3 individuals to run for SSC"
        value={noms} onChange={setNoms}
        placeholder="Full Name 1, Full Name 2, Full Name 3..." rows={3} />

      <SectionDivider title="Certification" />
      <div style={{ background: "#fffbf0", borderRadius: 12, padding: "16px 18px", marginBottom: 20, border: "1px solid #f0d070" }}>
        <p style={{ fontSize: 13.5, color: "#3a3a3a", lineHeight: 1.7, margin: "0 0 14px" }}>
          I certify that the information I have provided above is true to the best of my knowledge,
          without malice or intent to commit misrepresentation. I understand that any false or
          misleading information may result in withdrawal, expulsion, or disciplinary action.
        </p>
        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <input type="checkbox" checked={cert} onChange={(e) => setCert(e.target.checked)}
            style={{ width: 18, height: 18, accentColor: G, cursor: "pointer", flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#2a2a2a" }}>
            I agree to the certification statement above.
          </span>
        </label>
      </div>
      <button onClick={submit} disabled={!cert || loading} style={{
        width: "100%", padding: 14,
        background: cert ? G : "#c8d8d0",
        color: "#fff", border: "none", borderRadius: 10,
        fontSize: 15, fontWeight: 600,
        cursor: cert ? "pointer" : "not-allowed",
        transition: "background .2s", letterSpacing: 0.3,
      }}>
        {loading ? "Submitting your response..." : "Submit Survey"}
      </button>
    </>
  );
}