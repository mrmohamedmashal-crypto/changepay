import React from "react";

export function Dashboard() {
  return (
    <div>
      <div className="page-title">Overview</div>
      <div className="card-grid">
        <div className="card">
          <div className="metric-label">Total users</div>
          <div className="metric-value">128,450</div>
        </div>
        <div className="card">
          <div className="metric-label">Daily transactions</div>
          <div className="metric-value">52,310</div>
        </div>
        <div className="card">
          <div className="metric-label">Wallet balance</div>
          <div className="metric-value">EGP 4.8M</div>
        </div>
        <div className="card">
          <div className="metric-label">Fraud alerts</div>
          <div className="metric-value">12</div>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>txn_91af2c</td>
            <td>+201000000111</td>
            <td>EGP 1.50</td>
            <td>
              <span className="badge">Completed</span>
            </td>
          </tr>
          <tr>
            <td>txn_9aa0b1</td>
            <td>+201000000134</td>
            <td>EGP 0.75</td>
            <td>
              <span className="badge">Completed</span>
            </td>
          </tr>
          <tr>
            <td>txn_18c4e9</td>
            <td>+201000000221</td>
            <td>EGP 10.00</td>
            <td>
              <span className="badge">Completed</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

