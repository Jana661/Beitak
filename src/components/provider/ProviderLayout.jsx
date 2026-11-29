import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  INITIAL_EARNINGS_BY_MONTH,
  INITIAL_JOB_REQUESTS,
  INITIAL_PROVIDER_PROFILE,
  INITIAL_PROVIDER_SERVICES,
  INITIAL_TRANSACTIONS,
} from "../../pages/provider/providerMockData";
import "../../styles/provider.css";

export default function ProviderLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const [jobRequests, setJobRequests] = useState(() => [...INITIAL_JOB_REQUESTS]);
  const [services, setServices] = useState(() => [...INITIAL_PROVIDER_SERVICES]);
  const [providerProfile, setProviderProfile] = useState(() => ({
    ...INITIAL_PROVIDER_PROFILE,
    fullName: user?.fullName || INITIAL_PROVIDER_PROFILE.fullName,
    email: user?.email || INITIAL_PROVIDER_PROFILE.email,
    phone: user?.phone || INITIAL_PROVIDER_PROFILE.phone,
    specialty: user?.specialty || INITIAL_PROVIDER_PROFILE.specialty,
  }));

  const closeNavigation = () => setIsNavigationOpen(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const outletContext = {
    jobRequests,
    setJobRequests,
    services,
    setServices,
    providerProfile,
    setProviderProfile,
    earningsByMonth: INITIAL_EARNINGS_BY_MONTH,
    transactions: INITIAL_TRANSACTIONS,
  };

  return (
    <div className="provider-shell" dir="ltr">
      <aside className={`provider-sidebar${isNavigationOpen ? " is-open" : ""}`}>
        <div className="provider-sidebar-header">
          <NavLink
            to="/"
            className="provider-brand"
            onClick={closeNavigation}
          >
            <span><i className="fa-regular fa-house"></i></span><span>BEITAK</span>
          </NavLink>

          <button
            type="button"
            className="provider-menu-toggle"
            aria-label={isNavigationOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isNavigationOpen}
            aria-controls="provider-navigation"
            onClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
          >
            <i
              className={`fa-solid ${isNavigationOpen ? "fa-xmark" : "fa-bars"}`}
              aria-hidden="true"
            />
            <span>{isNavigationOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        <nav
          className="provider-nav"
          id="provider-navigation"
          aria-label="Provider navigation"
        >
          
          <NavLink
            to="/provider/dashboard"
            end
            className={({ isActive }) =>
              `provider-nav-link${isActive ? " active" : ""}`
            }
            onClick={closeNavigation}
          >
            <i className="fa-solid fa-chart-line" aria-hidden="true" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/provider/requests"
            className={({ isActive }) =>
              `provider-nav-link${isActive ? " active" : ""}`
            }
            onClick={closeNavigation}
          >
            <i className="fa-solid fa-clipboard-list" aria-hidden="true" />
            <span>Job Requests</span>
          </NavLink>
          <NavLink
            to="/provider/services"
            className={({ isActive }) =>
              `provider-nav-link${isActive ? " active" : ""}`
            }
            onClick={closeNavigation}
          >
            <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
            <span>My Services</span>
          </NavLink>
          <NavLink
            to="/provider/profile"
            className={({ isActive }) =>
              `provider-nav-link${isActive ? " active" : ""}`
            }
            onClick={closeNavigation}
          >
            <i className="fa-solid fa-user-gear" aria-hidden="true" />
            <span>Profile &amp; Earnings</span>
          </NavLink>

          <Link to="/" className="customer-nav-link">
            ← Back to Website
          </Link>
        </nav>

        <button
          type="button"
          className="provider-logout-btn"
          onClick={handleLogout}
        >
          <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </aside>

      <div className="provider-main">
        <header className="provider-topbar">
          <span className="provider-welcome">
            Welcome back, {providerProfile.fullName || "Provider"}
          </span>
          <span className="provider-role-badge">Provider Account</span>
        </header>

        <main className="provider-content">
          <Outlet context={outletContext} />
        </main>
      </div>
    </div>
  );
}