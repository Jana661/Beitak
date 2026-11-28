import { useState } from "react";

const INITIAL_REVIEWS = [
  {
    id: 1,
    service: "Kitchen Plumbing Repair",
    provider: "Mahmoud Ali",
    rating: 5,
    comment: "Arrived right on time and fixed the leak cleanly. Highly recommended!",
    date: "Nov 23, 2026",
  },
];

export default function MyReviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [service, setService] = useState("");
  const [provider, setProvider] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!service.trim() || !provider.trim() || !comment.trim()) return;

    const newReview = {
      id: Date.now(),
      service,
      provider,
      rating: Number(rating),
      comment,
      date: "Just now",
    };

    setReviews([newReview, ...reviews]);
    setService("");
    setProvider("");
    setRating(5);
    setComment("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* فورم إضافة تقييم جديد */}
      <div className="customer-card">
        <div className="customer-card-header">
          <h3 className="customer-card-title">Write a Service Review</h3>
        </div>

        <form onSubmit={handleAddReview} className="customer-form">
          <div className="customer-field">
            <label className="customer-label">Service Name</label>
            <input
              type="text"
              placeholder="e.g., AC Maintenance"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="customer-input"
              required
            />
          </div>

          <div className="customer-field">
            <label className="customer-label">Provider Name</label>
            <input
              type="text"
              placeholder="e.g., Ahmed Hassan"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="customer-input"
              required
            />
          </div>

          <div className="customer-field">
            <label className="customer-label">Rating (1 to 5 Stars)</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="customer-input"
            >
              <option value={5}>★★★★★ (5 - Excellent)</option>
              <option value={4}>★★★★☆ (4 - Very Good)</option>
              <option value={3}>★★★☆☆ (3 - Good)</option>
              <option value={2}>★★☆☆☆ (2 - Fair)</option>
              <option value={1}>★☆☆☆☆ (1 - Poor)</option>
            </select>
          </div>

          <div className="customer-field">
            <label className="customer-label">Your Feedback</label>
            <textarea
              rows={3}
              placeholder="Share your experience with this service..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="customer-input"
              required
            />
          </div>

          <button type="submit" className="customer-primary-btn" style={{ width: "fit-content" }}>
            Submit Review
          </button>
        </form>
      </div>

      {/* قائمة التقييمات السابقة */}
      <div className="customer-card">
        <div className="customer-card-header">
          <h3 className="customer-card-title">My Submitted Reviews ({reviews.length})</h3>
        </div>

        <div className="customer-item-list">
          {reviews.map((rev) => (
            <div key={rev.id} className="customer-item-box">
              <div>
                <strong style={{ fontSize: "15px" }}>
                  {rev.service} — <span style={{ color: "#2563eb" }}>{rev.provider}</span>
                </strong>
                <div style={{ color: "#f59e0b", margin: "4px 0", fontSize: "14px" }}>
                  {"★".repeat(rev.rating)}
                  {"☆".repeat(5 - rev.rating)}
                </div>
                <p style={{ color: "#475569", fontSize: "14px" }}>{rev.comment}</p>
              </div>
              <span style={{ color: "#64748b", fontSize: "12px" }}>{rev.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}