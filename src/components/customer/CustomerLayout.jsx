import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/customer.css";

export default function CustomerLayout() {
  const { user, logout } = useAuth(); // جلب بيانات العميل الحالي ودالة الخروج
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="customer-layout" dir="ltr">
      {/* القائمة الجانبية الثابتة للعميل */}
      <aside className="customer-sidebar">
        <div className="customer-brand"><span><i class="fa-regular fa-house"></i></span> BEITAK</div>

        <nav className="customer-nav">
          <NavLink
            to="/customer/dashboard"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/customer/bookings"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            My Bookings
          </NavLink>
            
            
          <NavLink
            to="/customer/profile"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            My Profile
          </NavLink>

          <NavLink
            to="/customer/notifications"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            Notifications
          </NavLink>

          <NavLink
            to="/customer/reviews"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            My Reviews
          </NavLink>

          <NavLink to="/" className="customer-nav-link">
            ← Back to Website
          </NavLink>

          <NavLink
            to="/customer/dashboard"
            className={({ isActive }) =>
              `customer-nav-link ${isActive ? "active" : ""}`
            }
          >
            Dashboard
          </NavLink>
        </nav>

        <button onClick={handleLogout} className="customer-logout-btn">
          Logout
        </button>
      </aside>

      {/* المحتوى المتغير حسب الصفحة المختارة */}
      <div className="customer-main">
        <header className="customer-topbar">
          <span className="customer-welcome">
            Welcome back, {user?.fullName || "Customer"}
          </span>
          <span className="customer-badge-role">Customer Account</span>
        </header>

        <main className="customer-content">
          {/* هنا بتظهر الصفحة الفرعية اللي العميل فاتحها */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}