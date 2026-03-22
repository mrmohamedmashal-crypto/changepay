import React from "react";

export function Merchants() {
  return (
    <div>
      <div className="page-title">Merchants</div>
      <table className="table">
        <thead>
          <tr>
            <th>Merchant</th>
            <th>Code</th>
            <th>Status</th>
            <th>Today volume</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Green Kiosk</td>
            <td>code_12aa</td>
            <td>ACTIVE</td>
            <td>EGP 320</td>
          </tr>
          <tr>
            <td>Metro Snacks</td>
            <td>code_98bb</td>
            <td>ACTIVE</td>
            <td>EGP 210</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

