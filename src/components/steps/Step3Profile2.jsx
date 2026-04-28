import { Inp, Sel, Txt } from "../FormFields";
import { RELIGIONS, CIVIL_STATUS } from "../../constants";

export default function Step3Profile2({ P, sp }) {
  return (
    <>
      <Inp label="Email Address"   type="email" value={P.email}     onChange={(v) => sp("email", v)}     required hint="Your submission ID will be sent here" />
      <Inp label="Student ID Number"           value={P.studentId} onChange={(v) => sp("studentId", v)} required />
      <Inp label="Date of Birth"   type="date"  value={P.birthday}  onChange={(v) => sp("birthday", v)}  required />
      <Txt label="Permanent Address" value={P.address} onChange={(v) => sp("address", v)}
        placeholder="Street, Barangay, City/Municipality, Province, Zip Code" rows={2} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <Sel label="Religion"     value={P.religion}     onChange={(v) => sp("religion", v)}     options={RELIGIONS}    required />
        <Sel label="Civil Status" value={P.civilStatus}  onChange={(v) => sp("civilStatus", v)}  options={CIVIL_STATUS} required />
      </div>
    </>
  );
}