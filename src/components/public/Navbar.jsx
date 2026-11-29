import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // إغلاق القائمة المنسدلة تلقائياً عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getDashboardPath = () => {
    if (user?.role === "admin") return "/admin/dashboard";
    if (user?.role === "provider") return "/provider/dashboard";
    return "/customer/dashboard";
  };

  // الروابط التي تظهر داخل القائمة المنسدلة حسب نوع الحساب
  const getAccountLinks = () => {
    if (user?.role === "admin") {
      return [
        { label: "Admin Overview", to: "/admin/dashboard" },
        { label: "Manage Providers", to: "/admin/providers" },
        { label: "Manage Users", to: "/admin/users" },
        { label: "All Bookings", to: "/admin/bookings" },
      ];
    }

    if (user?.role === "provider") {
      return [
        { label: "Provider Dashboard", to: "/provider/dashboard" },
        { label: "Job Requests", to: "/provider/requests" },
        { label: "My Services", to: "/provider/services" },
        { label: "Profile & Earnings", to: "/provider/profile" },
      ];
    }

    return [
      { label: "Dashboard", to: "/customer/dashboard" },
      { label: "My Bookings", to: "/customer/bookings" },
      { label: "Notifications", to: "/customer/notifications" },
      { label: "My Reviews", to: "/customer/reviews" },
      { label: "My Profile", to: "/customer/profile" },
    ];
  };

  const closeAllMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeAllMenus();
    navigate("/login");
  };

  return (
    <header className="public-navbar">
      <Link to="/" className="public-logo" onClick={closeAllMenus}>
      <span><i className="fa-regular fa-house"></i></span>  BEITAK
      </Link>

      {/* زرار قائمة الموبايل */}
      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`public-nav-collapse ${menuOpen ? "open" : ""}`}>
        <nav className="public-nav-links">
          <NavLink
            to="/"
            end
            onClick={closeAllMenus}
            className={({ isActive }) =>
              `public-nav-link ${isActive ? "active" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/services"
            onClick={closeAllMenus}
            className={({ isActive }) =>
              `public-nav-link ${isActive ? "active" : ""}`
            }
          >
            Services
          </NavLink>

          <NavLink
            to="/search"
            onClick={closeAllMenus}
            className={({ isActive }) =>
              `public-nav-link ${isActive ? "active" : ""}`
            }
          >
            Find Providers
          </NavLink>

          {user && (
            <NavLink
              to={getDashboardPath()}
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `public-nav-link ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="public-nav-actions">
          {user ? (
            /* حاوية القائمة المنسدلة للحساب */
            <div className="account-dropdown-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className="btn-primary account-dropdown-trigger"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span><i className="fa-regular fa-user"></i></span><span>{user.fullName || "My Account"}</span>
                <span style={{ fontSize: "12px" }}>{dropdownOpen ? "▲" : "▼"}</span>
              </button>

              {dropdownOpen && (
                <div className="account-dropdown-menu">
                  <div className="account-dropdown-header">
                    <strong>{user.fullName || "User"}</strong>
                    <span>{user.email}</span>
                  </div>

                  <div className="account-dropdown-divider" />

                  {getAccountLinks().map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeAllMenus}
                      className="account-dropdown-item"
                    >
                      {item.label}
                    </Link>
                  ))}

                  <div className="account-dropdown-divider" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="account-dropdown-item account-dropdown-logout"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" onClick={closeAllMenus} className="btn-outline">
                Sign In
              </Link>
              <Link to="/signup" onClick={closeAllMenus} className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}