import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

export const PROVIDERS_DATA = [
  {
    id: "1",
    name: "Ahmed Hassan",
    specialty: "AC Maintenance & Cooling",
    rating: 4.9,
    reviewsCount: 42,
    location: "Smouha, Alexandria",
    hourlyRate: "350 EGP",
    bio: "Certified HVAC technician with 8+ years of experience in split and central AC systems.",
  },
  {
    id: "2",
    name: "Mahmoud Ali",
    specialty: "Plumbing & Leak Repair",
    rating: 4.8,
    reviewsCount: 35,
    location: "Gleem, Alexandria",
    hourlyRate: "200 EGP",
    bio: "Specialist in modern plumbing installations, leak detection, and water heaters.",
  },
  {
    id: "3",
    name: "Omar Tarek",
    specialty: "Electrical Services",
    rating: 4.7,
    reviewsCount: 28,
    location: "Sidi Gaber, Alexandria",
    hourlyRate: "250 EGP",
    bio: "Licensed residential electrician handling panels, smart lighting, and emergency faults.",
  },
  {
    id: "4",
    name: "Kareem Adel",
    specialty: "Carpentry & Furniture",
    rating: 4.9,
    reviewsCount: 19,
    location: "Miami, Alexandria",
    hourlyRate: "220 EGP",
    bio: "Skilled carpenter for custom woodwork, door locks, and kitchen cabinet repairs.",
  },
];

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const results = PROVIDERS_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.specialty.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <div className="public-container">
      <h1 className="section-heading">Find Service Providers</h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: "10px", maxWidth: "600px", marginBottom: "28px" }}
      >
        <input
          type="text"
          placeholder="Search by specialty, technician name, or area..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            color: "#0f172a",
            fontSize: "14px",
          }}
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      <p style={{ color: "#64748b", marginBottom: "20px", fontSize: "14px" }}>
        Showing {results.length} verified technician(s)
      </p>

      <div className="cards-grid">
        {results.map((provider) => (
          <div key={provider.id} className="service-card">
            <div>
              <span className="service-category-badge">{provider.specialty}</span>
              <h3 style={{ fontSize: "19px", margin: "12px 0 4px 0" }}>{provider.name}</h3>
              <div style={{ color: "#f59e0b", fontSize: "14px", fontWeight: "600" }}>
                ★ {provider.rating} ({provider.reviewsCount} reviews)
              </div>
              <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
                Location: {provider.location}
              </p>
              <p style={{ color: "#475569", fontSize: "14px", marginTop: "10px", lineHeight: "1.4" }}>
                {provider.bio}
              </p>
            </div>

            <div>
              <div style={{ fontWeight: "700", marginBottom: "12px" }}>
                Visit Fee: {provider.hourlyRate}
              </div>
              <Link
                to={`/provider/${provider.id}`}
                className="btn-primary"
                style={{ display: "block", textAlign: "center" }}
              >
                View Profile & Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}