import React from "react";

export function Fraud() {
  return (
    <div>
      <div className="page-title">Fraud monitoring</div>
      <div className="card-grid">
        <div className="card">
          <div className="metric-label">Open alerts</div>
          <div className="metric-value">12</div>
        </div>
        <div className="card">
          <div className="metric-label">High severity</div>
          <div className="metric-value">3</div>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Flag</th>
            <th>User</th>
            <th>Rule</th>
            <th>Severity</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>fraud_1a2b3c</td>
            <td>+201000000999</td>
            <td>VELOCITY_HIGH</td>
            <td>HIGH</td>
          </tr>
          <tr>
            <td>fraud_6d7e8f</td>
            <td>+201000000111</td>
            <td>VOLUME_SPIKE</td>
            <td>MEDIUM</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

