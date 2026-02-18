import { NavLink, Routes, Route } from "react-router-dom";
import ManageTables from "./ManageTables";
import ApproveBookings from "./ApproveBookings";
import OwnerPayments from "./OwnerPayments";
import "../../styles/dashboard.css";

export default function OwnerDashboard() {
  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <span>🎱</span> Owner Panel
        </div>

        <NavLink to="/owner" end>
          <span>📊</span> Dashboard
        </NavLink>
        <NavLink to="/owner/tables">
          <span>🎯</span> Manage Tables
        </NavLink>
        <NavLink to="/owner/bookings">
          <span>✅</span> Approve Bookings
        </NavLink>
        <NavLink to="/owner/payments">
          <span>💵</span> View Payments
        </NavLink>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <Routes>
          <Route index element={<OwnerHome />} />
          <Route path="tables" element={<ManageTables />} />
          <Route path="bookings" element={<ApproveBookings />} />
          <Route path="payments" element={<OwnerPayments />} />
        </Routes>
      </main>
    </div>
  );
}

function OwnerHome() {
  return (
    <>
      <h1>
        <span>👋</span> Welcome, Owner!
      </h1>

      <div className="card-grid">
        <div className="card">🎯 Manage Tables</div>
        <div className="card">✅ Approve Bookings</div>
        <div className="card">💵 View Payments</div>
      </div>
    </>
  );
}