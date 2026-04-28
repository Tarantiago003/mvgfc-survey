import { Inp, Sel } from "../FormFields";
import { COURSES, GENDERS } from "../../constants";

export default function Step2Profile1({ P, sp }) {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <Inp label="Last Name"  value={P.lastName}  onChange={(v) => sp("lastName", v)}  required />
        <Inp label="First Name" value={P.firstName} onChange={(v) => sp("firstName", v)} required />
      </div>
      <Inp label="Middle Initial" value={P.mi} onChange={(v) => sp("mi", v)} placeholder="e.g. D." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <Inp label="Age" type="number" value={P.age} onChange={(v) => sp("age", v)} required />
        <Inp
          label="Length of Stay (months)" type="number"
          value={P.lengthOfStay} onChange={(v) => sp("lengthOfStay", v)}
          placeholder="e.g. 24" required hint="Total months at MVGFC"
        />
      </div>
      <Sel label="Course / Program" value={P.course}  onChange={(v) => sp("course", v)}  options={COURSES}  required />
      <Sel label="Gender"           value={P.gender}  onChange={(v) => sp("gender", v)}  options={GENDERS}  required />
    </>
  );
}