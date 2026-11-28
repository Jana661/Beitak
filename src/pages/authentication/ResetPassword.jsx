import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // قراءة الإيميل اللي اتكتب في خطوة ForgotPassword
  useEffect(() => {
    const savedEmail = localStorage.getItem("beitak_reset_email");
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (code.trim().length !== 6) {
      setError("Please enter a valid 6-digit verification code.");
      return;
    }

    if (newPassword.length < 6) {
      setError("The new password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    // مسح الإيميل المؤقت وتأكيد التغيير
    localStorage.removeItem("beitak_reset_email");
    setSuccess(true);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="auth-container" dir="rtl">
      <div className="auth-card">
        <h2 className="auth-title">Set New Password</h2>
        <p className="auth-subtitle">
          Enter the verification code sent to <strong>{email || "your email address"}</strong> and your new password
        </p>

        {error && <div className="auth-error">{error}</div>}

        {success && (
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
            The password has been changed successfully! Redirecting to login...
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label className="auth-label">Verification Code (6 digits)</label>
            <input
              type="text"
              maxLength={6}
              placeholder="e.g., 123456"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError("");
              }}
              className="auth-input"
              style={{ textAlign: "center", letterSpacing: "4px" }}
            />
          </div>

          <div className="auth-input-group">
            <label className="auth-label">New Password</label>
            <input
              type="password"
              placeholder="******"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setError("");
              }}
              className="auth-input"
            />
          </div>

          <div className="auth-input-group">
            <label className="auth-label">Confirm New Password</label>
            <input
              type="password"
              placeholder="******"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              className="auth-input"
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Save Password
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login" className="auth-link">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}