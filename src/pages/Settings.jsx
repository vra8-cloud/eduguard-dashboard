import { useState } from "react";

export default function Settings() {
  const [enableAlerts, setEnableAlerts] = useState(true);
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [refreshRate, setRefreshRate] = useState("3");
  const [sensitivity, setSensitivity] = useState(70);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  return (
    <div>
      <h2 style={{ marginTop: 0, marginBottom: 6 }}>Settings</h2>
      <p style={{ marginTop: 0, marginBottom: 16, color: "#64748b" }}>
        Configure monitoring preferences and alert behavior.
      </p>

      <div style={{ display: "grid", gap: 12 }}>
        <Card>
          <Row
            title="Enable Alerts"
            description="Show warnings when latency is high or integrity drops."
            right={
              <Toggle
                checked={enableAlerts}
                onChange={() => setEnableAlerts((v) => !v)}
              />
            }
          />
        </Card>

        <Card>
          <Row
            title="Live Updates"
            description="Automatically refresh charts and metrics in real-time."
            right={
              <Toggle
                checked={liveUpdates}
                onChange={() => setLiveUpdates((v) => !v)}
              />
            }
          />
        </Card>

        <Card>
          <Row
            title="Refresh Rate"
            description="How often the dashboard updates (in seconds)."
            right={
              <select
                value={refreshRate}
                onChange={(e) => setRefreshRate(e.target.value)}
                style={selectStyle}
              >
                <option value="3">Every 3s</option>
                <option value="5">Every 5s</option>
                <option value="10">Every 10s</option>
              </select>
            }
          />
        </Card>

        <Card>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 800, color: "#0f172a" }}>Alert Sensitivity</div>
                <div style={{ marginTop: 4, color: "#64748b", fontSize: 13 }}>
                  Higher sensitivity triggers warnings earlier.
                </div>
              </div>
              <div
                style={{
                  fontWeight: 900,
                  color: "#0f172a",
                  padding: "6px 10px",
                  borderRadius: 999,
                  border: "1px solid #E5E7EB",
                  background: "#F8FAFC",
                  alignSelf: "start",
                }}
              >
                {sensitivity}%
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              style={{ width: "100%" }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 12 }}>
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={handleSave} style={primaryButton}>
          Save Changes
        </button>

        {saved && (
          <span style={{ color: "#16a34a", fontWeight: 800 }}>
            ✅ Saved!
          </span>
        )}
      </div>

      <div
        style={{
          marginTop: 18,
          padding: 12,
          borderRadius: 12,
          border: "1px solid #E5E7EB",
          background: "#F8FAFC",
          color: "#64748b",
          fontSize: 13,
        }}
      >
        <strong style={{ color: "#0f172a" }}>Tip:</strong> In a real product, these settings would be stored in a database
        and applied to the monitoring engine.
      </div>
    </div>
  );
}

/* --- UI helpers --- */

function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid #E5E7EB",
        borderRadius: 14,
        padding: 14,
        background: "white",
      }}
    >
      {children}
    </div>
  );
}

function Row({ title, description, right }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
      <div style={{ minWidth: 220 }}>
        <div style={{ fontWeight: 800, color: "#0f172a" }}>{title}</div>
        <div style={{ marginTop: 4, color: "#64748b", fontSize: 13 }}>
          {description}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>{right}</div>
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 52,
        height: 30,
        borderRadius: 999,
        border: "1px solid #E5E7EB",
        background: checked ? "#4F46E5" : "#F1F5F9",
        position: "relative",
        cursor: "pointer",
        transition: "0.2s",
      }}
      aria-pressed={checked}
    >
      <span
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: "white",
          position: "absolute",
          top: 2.5,
          left: checked ? 26 : 3,
          transition: "0.2s",
          boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
        }}
      />
    </button>
  );
}

const selectStyle = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #E5E7EB",
  background: "white",
  fontWeight: 700,
  color: "#0f172a",
  outline: "none",
};

const primaryButton = {
  padding: "10px 14px",
  borderRadius: 12,
  border: "1px solid #4338CA",
  background: "#4F46E5",
  color: "white",
  fontWeight: 900,
  cursor: "pointer",
};
