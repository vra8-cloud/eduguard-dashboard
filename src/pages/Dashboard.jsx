import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState([
    { time: "10:00", latency: 120, integrity: 98 },
    { time: "10:05", latency: 135, integrity: 96 },
    { time: "10:10", latency: 110, integrity: 97 },
    { time: "10:15", latency: 150, integrity: 94 },
    { time: "10:20", latency: 130, integrity: 95 },
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];

        const nextTime = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        const nextLatency = Math.max(
          20,
          Math.min(200, (last?.latency ?? 120) + (Math.random() * 30 - 10))
        );

        const nextIntegrity = Math.max(
          70,
          Math.min(100, (last?.integrity ?? 95) + (Math.random() * 2 - 1.5))
        );

        const nextPoint = {
          time: nextTime,
          latency: Math.round(nextLatency),
          integrity: Math.round(nextIntegrity),
        };

        return [...prev.slice(-19), nextPoint];
      });
    }, 3000);

    return () => clearInterval(id);
  }, []);

  const latest = data[data.length - 1];
  const avgLatency = Math.round(
    data.reduce((sum, d) => sum + d.latency, 0) / data.length
  );
  const latestIntegrity = latest?.integrity ?? 0;

  // Simple alert logic
  const isLatencyHigh = latest?.latency > 150;
  const isIntegrityLow = latestIntegrity < 90;

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Dashboard Overview</h2>

      {(isLatencyHigh || isIntegrityLow) && (
        <div
          style={{
            padding: 12,
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            background: "rgba(245,158,11,0.10)",
            marginBottom: 16,
            fontWeight: 600,
          }}
        >
          ⚠️ Warning:{" "}
          {isLatencyHigh ? "High latency detected. " : ""}
          {isIntegrityLow ? "Integrity score dropped." : ""}
        </div>
      )}

      {/* Metric Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        <MetricCard title="Active Sensors" value="24" />
        <MetricCard title="Avg Latency" value={`${avgLatency} ms`} />
        <MetricCard title="Integrity Score" value={`${latestIntegrity}%`} />
        <MetricCard
          title="Status"
          value={isLatencyHigh || isIntegrityLow ? "Warning" : "OK"}
          emphasis={isLatencyHigh || isIntegrityLow ? "warning" : "ok"}
        />
      </div>

      {/* Chart 1: Latency */}
      <div
        style={{
          marginTop: 32,
          background: "white",
          borderRadius: 12,
          padding: 16,
          border: "1px solid #e5e7eb",
        }}
      >
        <h3 style={{ marginBottom: 16 }}>Latency Over Time</h3>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 220]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="latency"
                stroke="#4F46E5"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Integrity */}
      <div
        style={{
          marginTop: 16,
          background: "white",
          borderRadius: 12,
          padding: 16,
          border: "1px solid #e5e7eb",
        }}
      >
        <h3 style={{ marginBottom: 16 }}>Integrity Score Over Time</h3>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} />
              <YAxis domain={[70, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="integrity"
                stroke="#22C55E"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, emphasis }) {
  const accent =
    emphasis === "warning" ? "#F59E0B" : emphasis === "ok" ? "#22C55E" : "#111827";

  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: 14 }}>{title}</div>
      <div
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginTop: 8,
          color: accent,
        }}
      >
        {value}
      </div>
    </div>
  );
}
