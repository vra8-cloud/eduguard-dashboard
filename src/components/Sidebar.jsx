import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 12px",
  borderRadius: 12,
  textDecoration: "none",
  color: isActive ? "white" : "#0f172a",
  background: isActive ? "#4F46E5" : "transparent",
  fontWeight: 700,
});

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 250,
        padding: 18,
        borderRight: "1px solid #E5E7EB",
        height: "100vh",
        position: "sticky",
        top: 0,
        background: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: "#EEF2FF",
            display: "grid",
            placeItems: "center",
            fontWeight: 900,
            color: "#4F46E5",
          }}
        >
          EG
        </div>
        <div>
          <div style={{ fontWeight: 900, fontSize: 16, color: "#0f172a" }}>EduGuard</div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Monitoring Dashboard</div>
        </div>
      </div>

      <nav style={{ display: "grid", gap: 8 }}>
        <NavLink to="/dashboard" style={linkStyle}>
          📊 Dashboard
        </NavLink>
        <NavLink to="/reports" style={linkStyle}>
          📈 Reports
        </NavLink>
        <NavLink to="/settings" style={linkStyle}>
          ⚙️ Settings
        </NavLink>
      </nav>

      <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid #E5E7EB" }}>
        <div style={{ fontSize: 12, color: "#64748b" }}>Status</div>
        <div style={{ marginTop: 6, fontWeight: 800, color: "#0f172a" }}>Live</div>
      </div>
    </aside>
  );
}
