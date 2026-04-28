import { iStyle, focusStyle, blurStyle, labelStyle, G } from "../styles";

export function Field({ label, required, children, hint }) {
  return (
    <div style={{ marginBottom: 18 }}>
      {label && (
        <label style={labelStyle}>
          {label}
          {required && <span style={{ color: "#c0392b", marginLeft: 2 }}>*</span>}
        </label>
      )}
      {children}
      {hint && <p style={{ margin: "5px 0 0", fontSize: 12, color: "#94a89e" }}>{hint}</p>}
    </div>
  );
}

export function Inp({ label, type = "text", value, onChange, placeholder, required, hint }) {
  return (
    <Field label={label} required={required} hint={hint}>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={iStyle}
        onFocus={(e) => {
          e.target.style.borderColor = focusStyle.borderColor;
          e.target.style.boxShadow = focusStyle.boxShadow;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = blurStyle.borderColor;
          e.target.style.boxShadow = blurStyle.boxShadow;
        }}
      />
    </Field>
  );
}

export function Sel({ label, value, onChange, options, required }) {
  return (
    <Field label={label} required={required}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          ...iStyle,
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231a6b3c' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = focusStyle.borderColor;
          e.target.style.boxShadow = focusStyle.boxShadow;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = blurStyle.borderColor;
          e.target.style.boxShadow = blurStyle.boxShadow;
        }}
      >
        <option value="">Select an option</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </Field>
  );
}

export function Txt({ label, value, onChange, placeholder, rows = 3, hint }) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        style={{ ...iStyle, resize: "vertical", lineHeight: 1.6 }}
        onFocus={(e) => {
          e.target.style.borderColor = focusStyle.borderColor;
          e.target.style.boxShadow = focusStyle.boxShadow;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = blurStyle.borderColor;
          e.target.style.boxShadow = blurStyle.boxShadow;
        }}
      />
    </Field>
  );
}