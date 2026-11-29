import { useState } from "react";

const INITIAL_BOOKINGS = [
  {
    id: "BK-1024",
    service: "AC Maintenance & Gas Refill",
    provider: "Ahmed Hassan",
    date: "Nov 29, 2026 - 11:00 AM",
    price: "450 EGP",
    status: "Confirmed",
  },
  {
    id: "BK-1019",
    service: "Electrical Panel Inspection",
    provider: "Omar Tarek",
    date: "Dec 02, 2026 - 02:00 PM",
    price: "350 EGP",
    status: "Pending",
  },
  {
    id: "BK-1021",
    service: "Kitchen Plumbing Repair",
    provider: "Mahmoud Ali",
    date: "Nov 22, 2026 - 10:30 AM",
    price: "300 EGP",
    status: "Completed",
  },
];

export default function MyBookings() {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [filter, setFilter] = useState("All");

  // تصفية الحجوزات حسب التاب المختار
  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((item) => item.status === filter);

  // إلغاء حجز معلق
  const handleCancel = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b))
    );
  };

  return (
    <div className="customer-card">
      <div className="customer-card-header">
        <h3 className="customer-card-title">My Bookings</h3>
      </div>

      {/* أزرار الفلترة */}
      <div className="customer-tabs">
        {["All", "Confirmed", "Pending", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`customer-tab-btn ${filter === tab ? "active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <table className="customer-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Service</th>
            <th>Provider</th>
            <th>Date & Time</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map((booking) => (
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
              <td>
                {booking.status === "Pending" ? (
                  <button
                    onClick={() => handleCancel(booking.id)}
                    className="customer-danger-btn"
                  >
                    Cancel
                  </button>
                ) : (
                  <span style={{ color: "#94a3b8", fontSize: "13px" }}>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}