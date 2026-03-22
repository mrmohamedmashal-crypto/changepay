import React from "react";

export function Wallets() {
  return (
    <div>
      <div className="page-title">Wallets</div>
      <table className="table">
        <thead>
          <tr>
            <th>Wallet</th>
            <th>User</th>
            <th>Balance</th>
            <th>Currency</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>wlt_abc123</td>
            <td>+201000000111</td>
            <td>EGP 12.50</td>
            <td>EGP</td>
          </tr>
          <tr>
            <td>wlt_def456</td>
            <td>+201000000221</td>
            <td>EGP 3.25</td>
            <td>EGP</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

