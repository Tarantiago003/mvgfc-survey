export default function SectionDivider({ title }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0 16px" }}>
      <div style={{ height: 1, flex: 1, background: "#e8f0ec" }} />
      <span style={{
        fontSize: 11, fontWeight: 700, color: "#94a89e",
        textTransform: "uppercase", letterSpacing: 1,
      }}>
        {title}
      </span>
      <div style={{ height: 1, flex: 1, background: "#e8f0ec" }} />
    </div>
  );
}