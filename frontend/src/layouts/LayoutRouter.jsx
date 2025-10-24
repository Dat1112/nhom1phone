import React from "react";

const LayoutRouter = ({ children }) => {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <header style={{ marginBottom: "20px", background: "#222", color: "#fff", padding: "10px" }}>
        <h2>🌐 My Website</h2>
      </header>

      <main>{children}</main>

      <footer style={{ marginTop: "20px", textAlign: "center", color: "#777" }}>
        <small>© 2025 My Web App</small>
      </footer>
    </div>
  );
};

export default LayoutRouter;
