import React from "react";

export function Settings() {
  return (
    <div>
      <div className="page-title">Settings</div>
      <div className="card-grid">
        <div className="card">
          <div className="metric-label">Transfer limits</div>
          <div className="metric-value">EGP 0.25 - 20.00</div>
        </div>
        <div className="card">
          <div className="metric-label">Transaction fee</div>
          <div className="metric-value">EGP 0.10</div>
        </div>
      </div>
      <div className="card">
        <div className="metric-label">Fraud thresholds</div>
        <div className="metric-value">Velocity: 10 / 5 min</div>
      </div>
    </div>
  );
}

