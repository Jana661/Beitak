import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // التحقق من إدخال البريد الإلكتروني
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    // حفظ الإيميل مؤقتاً لعرضه في الصفحة التالية
    localStorage.setItem("beitak_reset_email", email);
    setSent(true);

    // الانتقال لصفحة تعيين كلمة المرور الجديدة بعد ثانية ونصف
    setTimeout(() => {
      navigate("/reset-password");
    }, 1500);
  };

  return (
    <div className="auth-container" dir="rtl">
      <div className="auth-card">
        <h2 className="auth-title">Forgot your password?</h2>
        <p className="auth-subtitle">
          Enter your email address and we'll send you a code to reset your password
        </p>

        {error && <div className="auth-error">{error}</div>}

        {sent && (
          <div
            style={{
              backgroundColor: "#ecfdf5",
              color: "#059669",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "13px",
              marginBottom: "16px",
              border: "1px solid #a7f3d0",
            }}
          >
            A verification code has been sent to <strong>{email}</strong>. Please check your inbox.
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label className="auth-label">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="auth-input"
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Send Verification Code
          </button>
        </form>

        <p className="auth-footer">
          Remember your password?{" "}
          <Link to="/login" className="auth-link">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
