export default function Header({ title }) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: 24, color: "#0f172a" }}>{title}</h1>
        <div style={{ marginTop: 4, fontSize: 13, color: "#64748b" }}>
          Overview of real-time metrics and reports
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <input
          placeholder="Search device..."
          style={{
            width: 220,
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #E5E7EB",
            outline: "none",
            background: "white",
          }}
        />
        <div
          title="Profile"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "#EEF2FF",
            display: "grid",
            placeItems: "center",
            fontWeight: 900,
            color: "#4F46E5",
            border: "1px solid #C7D2FE",
          }}
        >
          EV
        </div>
      </div>
    </header>
  );
}
