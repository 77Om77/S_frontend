import { NavLink } from "react-router-dom";

export default function UserSidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">
        <span>🎱</span> Snooker
      </h2>

      <NavLink to="/user/book">
        <span>🎯</span> Book Table
      </NavLink>
      <NavLink to="/user/bookings">
        <span>📅</span> My Bookings
      </NavLink>
      <NavLink to="/user/payments">
        <span>💰</span> Payments
      </NavLink>

      {/* You can add a logout button here if not placed elsewhere */}
    </div>
  );
}