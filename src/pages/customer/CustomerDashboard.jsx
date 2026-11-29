import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// بيانات تجريبية للحجوزات لحين الربط مع الـ Backend
const RECENT_BOOKINGS = [
  {
    id: "BK-1024",
    service: "AC Maintenance & Gas Refill",
    provider: "Ahmed Hassan",
    date: "Nov 29, 2026",
    price: "450 EGP",
    status: "Confirmed",
  },
  {
    id: "BK-1021",
    service: "Kitchen Plumbing Repair",
    provider: "Mahmoud Ali",
    date: "Nov 22, 2026",
    price: "300 EGP",
    status: "Completed",
  },
  {
    id: "BK-1019",
    service: "Electrical Panel Inspection",
    provider: "Omar Tarek",
    date: "Dec 02, 2026",
    price: "350 EGP",
    status: "Pending",
  },
];

export default function CustomerDashboard() {
  const { user } = useAuth();

  return (
    <div>
      {/* كروت الإحصائيات السريعة */}
      <div className="customer-stats-grid">
        <div className="customer-stat-card">
          <div className="customer-stat-label">Active Bookings</div>
          <div className="customer-stat-value">2</div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-label">Completed Services</div>
          <div className="customer-stat-value">8</div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-label">Pending Reviews</div>
          <div className="customer-stat-value">1</div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-label">Account Email</div>
          <div className="customer-stat-value" style={{ fontSize: "15px", marginTop: "8px" }}>
            {user?.email || "customer@beitak.com"}
          </div>
        </div>
      </div>

      {/* جدول أحدث الحجوزات */}
      <div className="customer-card">
        <div className="customer-card-header">
          <h3 className="customer-card-title">Recent Service Bookings</h3>
          <Link to="/customer/bookings" className="customer-primary-btn">
            View All Bookings
          </Link>
        </div>

        <table className="customer-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Service</th>
              <th>Provider</th>
              <th>Scheduled Date</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_BOOKINGS.map((booking) => (
              <tr key={booking.id}>
                <td>
                  <strong>{booking.id}</strong>
                </td>
                <td>{booking.service}</td>
                <td>{booking.provider}</td>
                <td>{booking.date}</td>
                <td>{booking.price}</td>
                <td>
                  <span
                    className={`status-pill status-${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}