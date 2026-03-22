import React from "react";

export function Revenue() {
  return (
    <div>
      <div className="page-title">Revenue analytics</div>
      <div className="card-grid">
        <div className="card">
          <div className="metric-label">Fees today</div>
          <div className="metric-value">EGP 1,250</div>
        </div>
        <div className="card">
          <div className="metric-label">Fees this month</div>
          <div className="metric-value">EGP 28,420</div>
        </div>
      </div>
      <div className="card">
        <div className="metric-label">Revenue trend</div>
        <div className="metric-value">+12.4%</div>
      </div>
    </div>
  );
}

