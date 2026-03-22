import React from "react";

export function Referrals() {
  return (
    <div>
      <div className="page-title">Referrals</div>
      <table className="table">
        <thead>
          <tr>
            <th>Referral</th>
            <th>Referrer</th>
            <th>Referee</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ref_12ab</td>
            <td>+201000000111</td>
            <td>+201000000555</td>
            <td>PENDING</td>
          </tr>
          <tr>
            <td>ref_98cd</td>
            <td>+201000000222</td>
            <td>+201000000666</td>
            <td>REWARDED</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

