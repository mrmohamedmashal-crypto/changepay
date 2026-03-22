import React from "react";

export function Transactions() {
  return (
    <div>
      <div className="page-title">Transactions</div>
      <table className="table">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
            <th>Fee</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>txn_4b9c21</td>
            <td>+201000000111</td>
            <td>+201000000222</td>
            <td>EGP 1.50</td>
            <td>EGP 0.10</td>
          </tr>
          <tr>
            <td>txn_2a1d9f</td>
            <td>+201000000333</td>
            <td>+201000000111</td>
            <td>EGP 0.75</td>
            <td>EGP 0.10</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

