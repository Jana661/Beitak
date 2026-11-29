import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { PROVIDERS_DATA } from "./SearchResults";

export default function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const provider = PROVIDERS_DATA.find((p) => p.id === id) || PROVIDERS_DATA[0];

  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBookService = (e) => {
    e.preventDefault();

    // لو مش مسجل دخول نحوله على Login الأول
    if (!user) {
      navigate("/login");
      return;
    }

    setBooked(true);
    setTimeout(() => {
      navigate("/customer/bookings");
    }, 1500);
  };

  return (
    <div className="public-container" style={{ maxWidth: "850px" }}>
      <Link to="/search" style={{ color: "#2563eb", textDecoration: "none", fontSize: "14px", fontWeight: "600" }}>
        ← Back to Search Results
      </Link>

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "28px",
          marginTop: "16px",
        }}
      >
        <span className="service-category-badge">{provider.specialty}</span>
        <h1 style={{ fontSize: "28px", margin: "12px 0 6px 0" }}>{provider.name}</h1>
        <div style={{ color: "#f59e0b", fontWeight: "600", marginBottom: "12px" }}>
          ★ {provider.rating} ({provider.reviewsCount} customer reviews) • {provider.location}
        </div>
        <p style={{ color: "#475569", lineHeight: "1.6", marginBottom: "20px" }}>
          {provider.bio}
        </p>
        <div style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a" }}>
          Starting Visit Fee: {provider.hourlyRate}
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "24px 0" }} />

        <h3 style={{ fontSize: "18px", marginBottom: "14px" }}>Book an Appointment</h3>

        {booked && (
          <div
            style={{
              backgroundColor: "#ecfdf5",
              color: "#059669",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "16px",
              border: "1px solid #a7f3d0",
            }}
          >
            Booking confirmed with {provider.name}! Redirecting to My Bookings...
          </div>
        )}

        <form onSubmit={handleBookService} style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "450px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>
              Preferred Date & Time
            </label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                backgroundColor: "#ffffff",
                color: "#0f172a",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>
              Problem Description
            </label>
            <textarea
              rows={3}
              placeholder="Describe the issue briefly..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                backgroundColor: "#ffffff",
                color: "#0f172a",
              }}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: "fit-content" }}>
            {user ? "Confirm Booking" : "Sign In to Book"}
          </button>
        </form>
      </div>
    </div>
  );
}
