import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/auth.css";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const { login } = useAuth(); // دالة تسجيل الدخول من المخزن المركزي

  const [code, setCode] = useState("");
  const [pendingUser, setPendingUser] = useState(null);
  const [error, setError] = useState("");
  const [resendMsg, setResendMsg] = useState("");

  // قراءة بيانات المستخدم المؤقتة اللي اتسجلت في خطوة SignUp
  useEffect(() => {
    const saved = localStorage.getItem("beitak_pending_user");
    if (saved) {
      setPendingUser(JSON.parse(saved));
    }
  }, []);

  const handleVerify = (e) => {
    e.preventDefault();

    // التحقق إن الكود مكون من 6 أرقام
    if (code.trim().length !== 6) {
      setError("Please enter a 6-digit verification code.");
      return;
    }

    // تجهيز بيانات الحساب النهائي (لو مفيش بيانات مؤقتة بنحط بيانات افتراضية للتجربة)
    const verifiedUser = pendingUser || {
      fullName: "User Beitak",
      email: "user@beitak.com",
      role: "customer",
    };

    // مسح البيانات المؤقتة وتسجيل الدخول رسمياً في التطبيق
    localStorage.removeItem("beitak_pending_user");
    login(verifiedUser);

    // توجيه المستخدم حسب نوع حسابه
    if (verifiedUser.role === "provider") {
      navigate("/provider/dashboard");
    } else {
      navigate("/customer/dashboard");
    }
  };

  const handleResend = () => {
    setError("");
    setResendMsg("A new verification code has been sent to your email.");
  };

  return (
    <div className="auth-container" dir="rtl">
      <div className="auth-card">
        <h2 className="auth-title">Verify Email Address</h2>
        <p className="auth-subtitle">
          We have sent a 6-digit verification code to{" "}
          <strong>{pendingUser?.email || "your email address"}</strong>
        </p>

        {error && <div className="auth-error">{error}</div>}
        {resendMsg && (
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
            {resendMsg}
          </div>
        )}

        <form onSubmit={handleVerify} className="auth-form">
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
              style={{ textAlign: "center", letterSpacing: "6px", fontSize: "18px" }}
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Verify Account and Login
          </button>
        </form>

        <p className="auth-footer">
          Didn't receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            className="auth-link"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            Resend Code
          </button>
        </p>

        <p className="auth-footer" style={{ marginTop: "8px" }}>
          <Link to="/signup" className="auth-link">
            Back to Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
