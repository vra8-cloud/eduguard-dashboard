import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const alertsByType = [
  { type: "High Latency", alerts: 8 },
  { type: "Integrity Drop", alerts: 5 },
  { type: "Sensor Offline", alerts: 3 },
  { type: "Unusual Temp", alerts: 2 },
];

const integrityDistribution = [
  { name: "Good (95–100)", value: 62 },
  { name: "Moderate (90–94)", value: 28 },
  { name: "Low (<90)", value: 10 },
];

const pieColors = ["#22C55E", "#F59E0B", "#EF4444"];

export default function Reports() {
  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Reports</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 16,
        }}
      >
        {/* Bar Chart */}
        <Card title="Alerts by Category">
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={alertsByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" tick={{ fontSize: 10 }} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="alerts" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pie Chart */}
        <Card title="Integrity Status Distribution">
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={integrityDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {integrityDistribution.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Simple table */}
      <div style={{ marginTop: 16 }}>
        <Card title="Top Devices (sample)">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#6b7280", fontSize: 13 }}>
                <th style={{ padding: 10, borderBottom: "1px solid #e5e7eb" }}>
                  Device
                </th>
                <th style={{ padding: 10, borderBottom: "1px solid #e5e7eb" }}>
                  Avg Latency
                </th>
                <th style={{ padding: 10, borderBottom: "1px solid #e5e7eb" }}>
                  Integrity
                </th>
                <th style={{ padding: 10, borderBottom: "1px solid #e5e7eb" }}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { d: "Sensor-A12", l: "142ms", i: "94%", s: "Warning" },
                { d: "Sensor-B07", l: "98ms", i: "98%", s: "OK" },
                { d: "Sensor-C19", l: "121ms", i: "92%", s: "Warning" },
                { d: "Sensor-D03", l: "76ms", i: "99%", s: "OK" },
              ].map((row, idx) => (
                <tr key={idx}>
                  <td style={tdStyle}>{row.d}</td>
                  <td style={tdStyle}>{row.l}</td>
                  <td style={tdStyle}>{row.i}</td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        border: "1px solid #e5e7eb",
                        background:
                          row.s === "OK"
                            ? "rgba(34,197,94,0.12)"
                            : "rgba(245,158,11,0.14)",
                        fontWeight: 700,
                        fontSize: 12,
                      }}
                    >
                      {row.s}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: 12 }}>{title}</h3>
      {children}
    </div>
  );
}

const tdStyle = {
  padding: 10,
  borderBottom: "1px solid #f1f5f9",
  fontSize: 14,
};
