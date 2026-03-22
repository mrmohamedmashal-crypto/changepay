import React from "react";

export function Users() {
  return (
    <div>
      <div className="page-title">Users</div>
      <table className="table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Wallet</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>usr_91af2c</td>
            <td>+201000000111</td>
            <td>ACTIVE</td>
            <td>EGP 12.50</td>
          </tr>
          <tr>
            <td>usr_18c4e9</td>
            <td>+201000000221</td>
            <td>ACTIVE</td>
            <td>EGP 3.25</td>
          </tr>
          <tr>
            <td>usr_frozen</td>
            <td>+201000000999</td>
            <td>FROZEN</td>
            <td>EGP 120.00</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

