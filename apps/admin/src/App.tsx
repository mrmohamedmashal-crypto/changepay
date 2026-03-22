import React from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { Users } from "./pages/Users";
import { Transactions } from "./pages/Transactions";
import { Wallets } from "./pages/Wallets";
import { Fraud } from "./pages/Fraud";
import { Referrals } from "./pages/Referrals";
import { Revenue } from "./pages/Revenue";
import { Merchants } from "./pages/Merchants";
import { Settings } from "./pages/Settings";

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">ChangePay</div>
        <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Overview
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Users
        </NavLink>
        <NavLink to="/transactions" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Transactions
        </NavLink>
        <NavLink to="/wallets" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Wallets
        </NavLink>
        <NavLink to="/fraud" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Fraud
        </NavLink>
        <NavLink to="/referrals" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Referrals
        </NavLink>
        <NavLink to="/revenue" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Revenue
        </NavLink>
        <NavLink to="/merchants" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Merchants
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Settings
        </NavLink>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/wallets" element={<Wallets />} />
          <Route path="/fraud" element={<Fraud />} />
          <Route path="/referrals" element={<Referrals />} />
          <Route path="/revenue" element={<Revenue />} />
          <Route path="/merchants" element={<Merchants />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
