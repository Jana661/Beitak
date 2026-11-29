import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const POPULAR_SERVICES = [
  {
    name: "Plumbing",
    desc: "Leak repairs, pipe installations, faucets, and bathroom maintenance.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    name: "Electrical",
    desc: "Wiring fixes, lighting setup, switches, and circuit breaker inspections.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#facc15" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
  },
  {
    name: "Painting",
    desc: "Interior and exterior wall painting, touch-ups, and decorative finishes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".8" fill="#ef4444" stroke="none" />
        <circle cx="17.5" cy="10.5" r=".8" fill="#3b82f6" stroke="none" />
        <circle cx="8.5" cy="7.5" r=".8" fill="#22c55e" stroke="none" />
        <circle cx="6.5" cy="12.5" r=".8" fill="#a855f7" stroke="none" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "AC Maintenance",
    desc: "Air conditioner cleaning, gas refilling, cooling repair, and installation.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="m20 16-4-4 4-4" />
        <path d="m4 8 4 4-4 4" />
        <path d="m16 4-4 4-4-4" />
        <path d="m8 20 4-4 4 4" />
      </svg>
    ),
  },
  {
    name: "Carpentry",
    desc: "Custom woodwork, door locks, furniture assembly, and cabinet repairs.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l5 5L8 21H3v-5L15 4z" />
        <path d="M12 7l5 5" />
      </svg>
    ),
  },
  {
    name: "Cleaning",
    desc: "Deep home cleaning, upholstery washing, and post-renovation cleanup.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 5l-7 7" />
        <path d="M5 19l4-4 3 3-4 4H5v-3z" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    name: "Appliance Repair",
    desc: "Fixing washing machines, refrigerators, ovens, and water heaters.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#ef4444" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="none" />
        <path d="M3 12h18" stroke="#ffffff" />
      </svg>
    ),
  },
  {
    name: "Gardening",
    desc: "Lawn trimming, plant care, balcony landscaping, and garden upkeep.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="#bbf7d0" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    name: "Moving & Packing",
    desc: "Safe furniture wrapping, heavy lifting, and local transport across Alexandria.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    ),
  },
  {
    name: "Insects Control",
    desc: "Safe, odorless pest extermination and preventive home spraying.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 2 1.88 1.88" />
        <path d="M14.12 3.88 16 2" />
        <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
        <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" fill="#fee2e2" />
        <path d="M12 20v-9" />
        <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
        <path d="M6 13H2" />
        <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
        <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
        <path d="M22 13h-4" />
        <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
      </svg>
    ),
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "1",
    title: "Choose a Service",
    desc: "Tell us what you need, like plumbing, electrical work or cleaning.",
  },
  {
    num: "2",
    title: "Select a Professional",
    desc: "Compare approved providers by rating, area and estimated price.",
  },
  {
    num: "3",
    title: "Book Your Service",
    desc: "Send your request and follow its status from your dashboard.",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Trusted Professionals",
    desc: "Provider accounts are reviewed before they appear to customers.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#0d6efd">
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
      </svg>
    ),
  },
  {
    title: "Easy Booking",
    desc: "Send booking requests and track their status in one place.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 16l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Customer Reviews",
    desc: "Read ratings and comments from customers who used the service.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#facc15" stroke="#eab308" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "AI Assistance",
    desc: "Get help working out which service fits your problem.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="12" rx="3" />
        <path d="M12 2v6" />
        <circle cx="9" cy="13" r="1" fill="#0d6efd" />
        <circle cx="15" cy="13" r="1" fill="#0d6efd" />
        <path d="M9 17h6" />
      </svg>
    ),
  },
];

const COVERED_AREAS = [
  
  {
    city: "Alexandria",
    mainAreas: ["San Stefano", "Smouha", "Gleem", "Sidi Gaber", "Miami"],
    extraAreas: ["Kafr Abdo", "Stanley", "Roushdy", "Mandara", "Agami"],
  }
];

const FAQ_ITEMS = [
  {
    question: "What is a Baitak Technician?",
    answer:
      "A Baitak Technician is a verified, background-checked home maintenance professional specializing in services like plumbing, electrical work, AC maintenance, carpentry, or cleaning.",
  },
  {
    question: "Do prices include spare parts and supplies?",
    answer:
      "The listed price covers the inspection and labor fee. If spare parts or extra materials are required, the technician will inform you of the exact cost before starting the repair.",
  },
  {
    question: "Can I book more than one specialist for large jobs?",
    answer:
      "Yes, for big tasks like deep cleaning, painting, or moving & packing, you can request multiple professionals to finish the job faster.",
  },
  {
    question: "Can I book a same-day service?",
    answer:
      "Yes, same-day bookings are available depending on technician availability in your neighborhood in Alexandria, Cairo, or Giza.",
  },
  {
    question: "How do I track or cancel my booking?",
    answer:
      "Once you submit a booking request, you can track its status (Pending, Confirmed, or Completed) or cancel pending requests directly from your Customer Dashboard.",
  },
  {
    question: "Are all service providers reviewed before joining?",
    answer:
      "Yes, every provider account goes through identity and skill verification by the Baitak Admin team before appearing in search results.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllAreas, setShowAllAreas] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      {/* 1. Search / Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Your Home, Our Responsibility.</h1>
        <p className="hero-subtitle">
          Find the right home service for your needs in Alexandria.
        </p>

        <form onSubmit={handleSearch} className="hero-search-bar">
          <input
            type="text"
            placeholder="What service do you need?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="hero-search-input"
          />
          <button type="submit" className="hero-search-btn">
            Search
          </button>
        </form>
      </section>

      {/* 2. Popular Services Section */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Popular Services</h2>
            <p className="home-section-subtitle">
              Pick a service and see the professionals who offer it.
            </p>
          </div>

          <div className="popular-services-grid">
            {POPULAR_SERVICES.map((service) => (
              <Link
                key={service.name}
                to={`/search?q=${encodeURIComponent(service.name)}`}
                className="popular-service-card"
              >
                <div>{service.icon}</div>
                <span className="popular-service-name">{service.name}</span>
                <p className="popular-service-desc">{service.desc}</p>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link to="/services" className="btn-primary" style={{ padding: "12px 26px" }}>
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="home-section home-section-alt">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">How It Works</h2>
            <p className="home-section-subtitle">
              Three simple steps from problem to booking.
            </p>
          </div>

          <div className="steps-grid">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.num} className="step-item">
                <div className="step-circle">{step.num}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Baitak Section */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Why Choose Baitak?</h2>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.title} className="why-card">
                <div className="why-icon-box">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Covering All Areas in Egypt Section */}
      <section className="home-section home-section-alt">
        <div className="home-container">
          <div className="home-section-header">
            <div style={{ marginBottom: "10px", display: "flex", justifyContent: "center" }}>
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0d6efd"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h2 className="home-section-title">Covering All Areas in Egypt</h2>
          </div>

          <div className="areas-grid">
            {COVERED_AREAS.map((group) => {
              const displayedAreas = showAllAreas
                ? [...group.mainAreas, ...group.extraAreas]
                : group.mainAreas;

              return (
                <div key={group.city} className="area-card">
                  <div className="area-card-header">{group.city}</div>
                  <div className="area-tags-wrap">
                    {displayedAreas.map((area) => (
                      <Link
                        key={area}
                        to={`/search?q=${encodeURIComponent(area)}`}
                        className="area-tag"
                      >
                        {area}
                      </Link>
                    ))}

                    {!showAllAreas && group.extraAreas.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllAreas(true)}
                        className="area-more-badge"
                      >
                        +{group.extraAreas.length}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button
              type="button"
              onClick={() => setShowAllAreas((prev) => !prev)}
              className="areas-toggle-btn"
            >
              <span>{showAllAreas ? "Show fewer areas" : "See all areas we cover"}</span>
              <span style={{ fontSize: "12px" }}>{showAllAreas ? "▲" : "▼"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions Section */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="faq-question-btn"
                  >
                    <span>{item.question}</span>
                    <span className="faq-chevron">▼</span>
                  </button>

                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}