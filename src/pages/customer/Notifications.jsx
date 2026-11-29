import { useState } from "react";

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: "Booking Confirmed",
    message: "Ahmed Hassan confirmed your AC Maintenance request for Nov 29.",
    time: "15 mins ago",
    unread: true,
  },
  {
    id: 2,
    title: "Special Discount",
    message: "Get 15% off your next home cleaning booking with code BEITAK15.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 3,
    title: "Service Completed",
    message: "Your Kitchen Plumbing Repair (BK-1021) has been marked as completed.",
    time: "4 days ago",
    unread: false,
  },
];

export default function Notifications() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="customer-card">
      <div className="customer-card-header">
        <h3 className="customer-card-title">Notifications</h3>
        <button onClick={markAllRead} className="customer-tab-btn">
          Mark all as read
        </button>
      </div>

      <div className="customer-item-list">
        {items.map((item) => (
          <div
            key={item.id}
            className={`customer-item-box ${item.unread ? "unread" : ""}`}
          >
            <div>
              <strong style={{ display: "block", marginBottom: "4px", fontSize: "15px" }}>
                {item.title}
              </strong>
              <p style={{ color: "#475569", fontSize: "14px" }}>{item.message}</p>
            </div>
            <span style={{ color: "#64748b", fontSize: "12px", whiteSpace: "nowrap" }}>
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}