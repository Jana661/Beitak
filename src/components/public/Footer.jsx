import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-inner">
        <div>
          <strong style={{ color: "#ffffff", fontSize: "18px" }}>BEITAK</strong>
          <p style={{ fontSize: "13px", marginTop: "6px" }}>
            Trusted home maintenance & repair services at your doorstep.
          </p>
        </div>

        <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <Link to="/" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Home
          </Link>
          <Link to="/services" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Services
          </Link>
          <Link to="/search" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Providers
          </Link>
          <Link to="/login" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Sign In
          </Link>
        </div>

        <div style={{ fontSize: "13px" }}>
          © {new Date().getFullYear()} BEITAK. All rights reserved.
        </div>
      </div>
    </footer>
  );
}