import { useEffect, useState } from "react";
import { getAllSnookerTables } from "../../api/tableService";
import { Link } from "react-router-dom";
import "../../styles/landing.css";

export default function LandingPage() {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    getAllSnookerTables().then(res => setTables(res.data));
  }, []);

  return (
    <div className="landing-container">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Snooker Booking System</h1>
          <p>Book snooker tables easily. Manage bookings professionally.</p>

          <div className="hero-buttons">
            <Link to="/register" className="btn-primary">Get Started</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </div>
        </div>
      </section>

      {/* TABLES */}
      <section className="section" id="tables">
        <h2>Available Tables</h2>

        <div className="snooker-grid">
          {tables.slice(0, 5).map(t => (
            <div key={t.id} className="snooker-card">
              <h3>{t.name}</h3>
              <p><b>Area:</b> {t.area || t.location}</p>
              <p><b>City:</b> {t.city || "-"}</p>

              <div className="snooker-footer">
                <span>₹ {t.pricePerHour}/hr</span>
                <Link to="/login" className="btn-small">
                  Login to Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section light" id="how">
        <h2>How It Works</h2>

        <div className="how-grid">
          <div className="how-card">
            <h3>👤 Register</h3>
            <p>Register as User or Club Owner</p>
          </div>

          <div className="how-card">
            <h3>🎱 Book Table</h3>
            <p>Users book tables instantly</p>
          </div>

          <div className="how-card">
            <h3>🛠 Manage</h3>
            <p>Owners manage tables & bookings</p>
          </div>

          <div className="how-card">
            <h3>🔒 Secure</h3>
            <p>Role-based secure system</p>
          </div>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer className="footer" id="contact">
        <div>
          <h3>🎱 Snooker Booking</h3>
          <p>Smart snooker table booking & management platform.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Email: support@snookerbooking.com</p>
          <p>Phone: +91 7666551412</p>
        </div>
      </footer>
    </div>
  );
}
