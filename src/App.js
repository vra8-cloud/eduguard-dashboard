import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function Layout() {
  const location = useLocation();

  const titleMap = {
    "/dashboard": "Dashboard",
    "/reports": "Reports",
    "/settings": "Settings",
  };

  const title = titleMap[location.pathname] || "EduGuard";

  return (
    <div style={{ display: "flex", fontFamily: "system-ui" }}>
      <Sidebar />

      <main
        style={{
          flex: 1,
          padding: 24,
          background: "#F8FAFC",
          minHeight: "100vh",
        }}
      >
        <Header title={title} />

        <div
          style={{
            background: "white",
            borderRadius: 16,
            padding: 16,
            border: "1px solid #E5E7EB",
          }}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

