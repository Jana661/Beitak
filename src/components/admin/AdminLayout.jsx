import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/customer.css";

const links = [
  { to: "/admin/dashboard", label: "Overview", icon: "▦" },
  { to: "/admin/providers", label: "Manage Providers", icon: "♙" },
  { to: "/admin/users", label: "Manage Users", icon: "♧" },
  { to: "/admin/bookings", label: "All Bookings", icon: "▤" },
  { to: "/", label: "back to website", icon: "←", end: true },

];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeNavigation = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="customer-layout" style={{ minHeight: "100vh" }}>
      <aside
        className="customer-sidebar"
        style={{
          boxSizing: "border-box",
          flex: "0 0 250px",
          minHeight: "100vh",
          position: "relative",
          zIndex: 5,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div
            className="customer-brand"
            onClick={() => navigate("/")}
            style={{ marginBottom: 20, cursor: "pointer" }}
          >
            BEITAK
            <div style={{ color: "#94a3b8", fontSize: 10, letterSpacing: 2, marginTop: 4 }}>
              ADMIN CONSOLE
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((value) => !value)}
            
            style={{
              display: "none",
              border: "1px solid #e2e8f0",
              borderRadius: 8,
              background: "#fff",
              padding: "7px 10px",
              cursor: "pointer",
            }}
            className="admin-menu-toggle"
          >
            ☰
          </button>
        </div>

        <nav className="customer-nav" style={{ flex: 1 }}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMenuOpen(false)}
              
              className={({ isActive }) =>
                `customer-nav-link${isActive ? " active" : ""}`
              }
            >
              <span style={{ width: 20, textAlign: "center", fontSize: 17 }}>
                {link.icon}
              </span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="customer-logout-btn" onClick={handleLogout}>
          <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
          <span>Log out</span>
        </button>
      </aside>

      <main className="customer-main" style={{ minWidth: 0 }}>
        <header className="customer-topbar">
          <div>
            <div className="customer-welcome">
              Welcome back{user?.fullName ? `, ${user.fullName}` : ""}
            </div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 3 }}>
              Manage your BEITAK platform
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#dbeafe",
                color: "#1d4ed8",
                fontWeight: 700,
              }}
            >
              {(user?.fullName || user?.email || "A").charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>
                {user?.fullName || "Administrator"}
              </div>
              <span className="customer-badge-role">ADMIN</span>
            </div>
          </div>
        </header>
        <div className="customer-content" style={{ maxWidth: 1440, boxSizing: "border-box" }}>
          <Outlet />
        </div>
      </main>

      <style>{`
        @media (max-width: 860px) {
          .customer-layout { display: block; }
          .customer-sidebar { min-height: auto !important; width: 100% !important; }
          .admin-menu-toggle { display: inline-block !important; }
          .customer-sidebar .customer-nav { display: ${menuOpen ? "flex" : "none"}; flex-direction: column; }
          .customer-sidebar .customer-logout-btn { display: ${menuOpen ? "block" : "none"}; }
        }
      `}</style>
    </div>
  );
}
