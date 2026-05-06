import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/UserContext";

const Dashboard = () => {
  const { theme, setTheme } = useContext(UserContext);
  const dark = theme === "dark";

  const [stats, setStats] = useState({
    Users: 120,
    Sales: 75,
    Revenue: 1500,
    Growth: 6,
  });

  useEffect(() => {
    const id = setInterval(() => {
      setStats(s => ({
        Users: s.Users + 5,
        Sales: s.Sales + 2,
        Revenue: s.Revenue + 100,
        Growth: +(Math.random() * 10).toFixed(1),
      }));
    }, 3000);

    return () => clearInterval(id);
  }, []);

  const box = {
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    background: dark ? "#1e293b" : "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 30,
        background: dark ? "#0f172a" : "#f1f5f9",
        color: dark ? "#fff" : "#111",
        fontFamily: "Arial",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <h2>📊 Analytics Dashboard</h2>
        <p>Real-time data with shared user settings</p>

        <button
          onClick={() => setTheme(dark ? "light" : "dark")}
          style={{
            marginTop: 10,
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            background: "#6366f1",
            color: "#fff",
          }}
        >
          Toggle Theme
        </button>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
          gap: 15,
          marginTop: 25,
        }}
      >
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} style={box}>
            <h4>{k}</h4>
            <h2>
              {k === "Revenue"
                ? `₹${v}`
                : k === "Growth"
                ? `${v}%`
                : v}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;