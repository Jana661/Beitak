import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "beitak_admin_users";
const FILTERS = ["All", "Active", "Suspended"];

const INITIAL_USERS = [
  { id: "US-1001", name: "Nour Mohamed", email: "nour@gmail.com", phone: "01000000011", area: "Smouha", bookings: 12, status: "Active" },
  { id: "US-1002", name: "Mariam Adel", email: "mariam@example.com", phone: "01000000012", area: "Stanley", bookings: 8, status: "Active" },
  { id: "US-1003", name: "Hassan Mostafa", email: "hassan@example.com", phone: "01000000013", area: "Sidi Gaber", bookings: 5, status: "Active" },
  { id: "US-1004", name: "Salma Ahmed", email: "salma@example.com", phone: "01000000014", area: "Gleem", bookings: 9, status: "Active" },
  { id: "US-1005", name: "Omar Tarek", email: "omar@example.com", phone: "01000000015", area: "Roushdy", bookings: 4, status: "Suspended" },
];

function readUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return Array.isArray(saved) ? saved : INITIAL_USERS;
  } catch {
    return INITIAL_USERS;
  }
}

export default function ManageUsers() {
  const [users, setUsers] = useState(readUsers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }, [users]);

  const save = (next) => {
    setUsers(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if (selected) setSelected(next.find((item) => item.id === selected.id) || null);
  };

  const changeStatus = (id, status) => {
    save(users.map((u) => (u.id === id ? { ...u, status } : u)));
  };

  const visibleUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users.filter((u) => {
      const statusMatch = filter === "All" || u.status === filter;
      const searchMatch =
        !query ||
        [u.name, u.email, u.area, u.id].some((v) =>
          String(v || "").toLowerCase().includes(query)
        );
      return statusMatch && searchMatch;
    });
  }, [users, search, filter]);

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, color: "#0f172a" }}>Manage Users</h1>
        <p style={{ margin: "7px 0 0", color: "#64748b", fontSize: 14 }}>
          A clear view of the people who call BEITAK home.
        </p>
      </div>

      <section className="customer-card" style={{ marginBottom: 16 }}>
        <input
          className="customer-input"
          style={{ width: "100%", boxSizing: "border-box" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer name or email..."
          aria-label="Search users"
        />
      </section>

      <div className="customer-tabs">
        {FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            className={`customer-tab-btn${filter === status ? " active" : ""}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <section className="customer-card">
        <div className="customer-card-header">
          <div className="customer-card-title">Customers</div>
        </div>
        {visibleUsers.length === 0 ? (
          <p style={{ color: "#64748b" }}>No users match your search.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="customer-table">
              <thead>
                <tr><th>Customer</th><th>Area</th><th>Bookings</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {visibleUsers.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      <div style={{ color: "#94a3b8", fontSize: 12 }}>{u.email}</div>
                    </td>
                    <td>{u.area || "—"}</td>
                    <td>{u.bookings ?? 0}</td>
                    <td>
                      <span className={`status-pill ${u.status === "Active" ? "status-confirmed" : "status-suspended"}`}>
                        {u.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {u.status === "Suspended" ? (
                          <button type="button" className="customer-tab-btn" onClick={() => changeStatus(u.id, "Active")}>Restore</button>
                        ) : (
                          <button type="button" className="customer-danger-btn" onClick={() => changeStatus(u.id, "Suspended")}>Suspend</button>
                        )}
                        <button type="button" className="customer-tab-btn" onClick={() => setSelected(u)}>Details</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <style>{`.status-suspended { background: #fee2e2; color: #b91c1c; }`}</style>

      {selected && (
        <div role="dialog" aria-modal="true" aria-label="Customer details" onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.45)", zIndex: 20, display: "grid", placeItems: "center", padding: 16 }}>
          <section className="customer-card" onClick={(e) => e.stopPropagation()} style={{ width: "min(100%, 460px)", boxSizing: "border-box" }}>
            <div className="customer-card-header">
              <div className="customer-card-title">Customer Details</div>
              <button type="button" className="customer-tab-btn" onClick={() => setSelected(null)}>Close</button>
            </div>
            <p><strong>Name:</strong> {selected.name}</p>
            <p><strong>ID:</strong> {selected.id}</p>
            <p><strong>Email:</strong> {selected.email || "—"}</p>
            <p><strong>Phone:</strong> {selected.phone || "—"}</p>
            <p><strong>Area:</strong> {selected.area || "—"}</p>
            <p><strong>Bookings:</strong> {selected.bookings ?? 0}</p>
            <p><strong>Status:</strong> {selected.status}</p>
          </section>
        </div>
      )}
    </>
  );
}
