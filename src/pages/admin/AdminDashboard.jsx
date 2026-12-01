import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const PROVIDERS_KEY = "beitak_admin_providers";
const USERS_KEY = "beitak_admin_users";
const BOOKINGS_KEY = "beitak_bookings";

const seedProviders = [
  { id: "PR-1001", name: "Mostafa Nabil", specialty: "Electrical", area: "Sidi Gaber", email: "mostafa@example.com", phone: "01000000001", applied: "2026-11-27", status: "Pending" },
  { id: "PR-1002", name: "Mohamed Samir", specialty: "AC Maintenance", area: "Miami", email: "mohamed@example.com", phone: "01000000002", applied: "2026-11-27", status: "Pending" },
  { id: "PR-1003", name: "Dina Ahmed", specialty: "Cleaning", area: "Smouha", email: "dina@example.com", phone: "01000000003", applied: "2026-11-26", status: "Pending" },
  { id: "PR-1004", name: "Ahmed Hassan", specialty: "Plumbing", area: "Smouha", email: "ahmed@example.com", phone: "01000000004", applied: "2026-11-20", status: "Verified" },
  { id: "PR-1005", name: "Omar Ibrahim", specialty: "Carpentry", area: "Gleem", email: "omar@example.com", phone: "01000000005", applied: "2026-11-18", status: "Verified" },
];

const seedUsers = [
  { id: "US-1001", name: "Nour Mohamed", email: "nour@gmail.com", phone: "01000000011", area: "Smouha", bookings: 12, status: "Active" },
  { id: "US-1002", name: "Mariam Adel", email: "mariam@example.com", phone: "01000000012", area: "Stanley", bookings: 8, status: "Active" },
  { id: "US-1003", name: "Hassan Mostafa", email: "hassan@example.com", phone: "01000000013", area: "Sidi Gaber", bookings: 5, status: "Active" },
  { id: "US-1004", name: "Salma Ahmed", email: "salma@example.com", phone: "01000000014", area: "Gleem", bookings: 9, status: "Active" },
  { id: "US-1005", name: "Omar Tarek", email: "omar@example.com", phone: "01000000015", area: "Roushdy", bookings: 4, status: "Suspended" },
];

function readList(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function statusClass(status) {
  if (status === "Pending") return "status-pending";
  if (status === "Verified") return "status-confirmed";
  return "status-suspended";
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [providers, setProviders] = useState(() => readList(PROVIDERS_KEY, seedProviders));
  const [users] = useState(() => readList(USERS_KEY, seedUsers));
  const [bookings] = useState(() => readList(BOOKINGS_KEY));
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem(PROVIDERS_KEY)) {
      localStorage.setItem(PROVIDERS_KEY, JSON.stringify(providers));
    }
  }, [providers]);

  const pendingCount = providers.filter((p) => p.status === "Pending").length;
  const verifiedCount = providers.filter((p) => p.status === "Verified").length;

  const queue = useMemo(
    () =>
      [...providers]
        .sort((a, b) => (b.status === "Pending") - (a.status === "Pending"))
        .slice(0, 5),
    [providers]
  );

  const changeStatus = (id, status) => {
    const updated = providers.map((p) => (p.id === id ? { ...p, status } : p));
    setProviders(updated);
    localStorage.setItem(PROVIDERS_KEY, JSON.stringify(updated));
    if (selected) setSelected(updated.find((p) => p.id === selected.id) || null);
  };

  const firstName = (user?.fullName || user?.name || "Admin").split(" ")[0];

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, color: "#0f172a" }}>Platform overview</h1>
        <p style={{ margin: "7px 0 0", color: "#64748b", fontSize: 14 }}>
          Welcome, {firstName}. Here’s what’s happening across BEITAK.
        </p>
      </div>

      <section className="customer-stats-grid">
        <article className="customer-stat-card">
          <div className="customer-stat-label">Total Customers</div>
          <div className="customer-stat-value">{users.length.toLocaleString()}</div>
        </article>
        <article className="customer-stat-card">
          <div className="customer-stat-label">Verified Providers</div>
          <div className="customer-stat-value">{verifiedCount.toLocaleString()}</div>
        </article>
        <article className="customer-stat-card">
          <div className="customer-stat-label">Pending Approvals</div>
          <div className="customer-stat-value" style={{ color: "#2563eb" }}>{pendingCount}</div>
        </article>
        <article className="customer-stat-card">
          <div className="customer-stat-label">Platform Bookings</div>
          <div className="customer-stat-value">{bookings.length.toLocaleString()}</div>
        </article>
      </section>

      {pendingCount > 0 && (
        <section
          className="customer-card"
          style={{
            background: "#eff6ff",
            marginBottom: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div className="customer-card-title">
              {pendingCount} professional{pendingCount > 1 ? "s are" : " is"} waiting to join
            </div>
            <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
              Review their identity and qualifications before approving.
            </div>
          </div>
          <Link to="/admin/providers" className="customer-tab-btn" style={{ textDecoration: "none" }}>
            Review Providers
          </Link>
        </section>
      )}

      <section className="customer-card">
        <div className="customer-card-header">
          <div className="customer-card-title">Provider Verification Queue</div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="customer-table">
            <thead>
              <tr><th>Provider</th><th>Specialty / area</th><th>Applied</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {queue.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>ID and credentials on record</div>
                  </td>
                  <td>
                    {p.specialty || "—"}
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>{p.area || "—"}</div>
                  </td>
                  <td>{formatDate(p.applied)}</td>
                  <td><span className={`status-pill ${statusClass(p.status)}`}>{p.status}</span></td>
                  <td>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {p.status === "Pending" && (
                        <button type="button" className="customer-primary-btn" onClick={() => changeStatus(p.id, "Verified")}>Approve</button>
                      )}
                      {p.status === "Verified" && (
                        <button type="button" className="customer-danger-btn" onClick={() => changeStatus(p.id, "Suspended")}>Suspend</button>
                      )}
                      {p.status === "Suspended" && (
                        <button type="button" className="customer-tab-btn" onClick={() => changeStatus(p.id, "Verified")}>Restore</button>
                      )}
                      <button type="button" className="customer-tab-btn" onClick={() => setSelected(p)}>Details</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <style>{`.status-suspended { background: #fee2e2; color: #b91c1c; }`}</style>

      {selected && (
        <div role="dialog" aria-modal="true" aria-label="Provider details" onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.45)", zIndex: 20, display: "grid", placeItems: "center", padding: 16 }}>
          <section className="customer-card" onClick={(e) => e.stopPropagation()} style={{ width: "min(100%, 480px)", boxSizing: "border-box" }}>
            <div className="customer-card-header">
              <div className="customer-card-title">Provider Details</div>
              <button type="button" className="customer-tab-btn" onClick={() => setSelected(null)}>Close</button>
            </div>
            <p><strong>Name:</strong> {selected.name}</p>
            <p><strong>Email:</strong> {selected.email || "—"}</p>
            <p><strong>Phone:</strong> {selected.phone || "—"}</p>
            <p><strong>Specialty:</strong> {selected.specialty || "—"}</p>
            <p><strong>Area:</strong> {selected.area || "—"}</p>
            <p><strong>Applied:</strong> {formatDate(selected.applied)}</p>
            <p><strong>Status:</strong> {selected.status}</p>
          </section>
        </div>
      )}
    </>
  );
}
