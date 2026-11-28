import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); // دالة تسجيل الدخول من المخزن المركزي

  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // التحقق من إدخال الإيميل وكلمة المرور
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    // إنشاء بيانات اليوزر وحفظها في AuthContext
    const userData = {
      fullName: email.split("@")[0], // استخراج اسم مبدئي من الإيميل
      email,
      role,
    };

    login(userData);

    // توجيه المستخدم للصفحة المناسبة حسب دوره
    if (role === "provider") {
      navigate("/provider/dashboard");
    } else if (role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/customer/dashboard");
    }
  };

  return (
    <div className="auth-container" dir="rtl">
      <div className="auth-card">
        <h2 className="auth-title">Login to Beitak</h2>
        <p className="auth-subtitle">Welcome back! Please enter your credentials to access your account.</p>

        {/* اختيار نوع الحساب */}
        <div className="auth-role-group">
          <button
            type="button"
            onClick={() => setRole("customer")}
            className={`auth-role-btn ${role === "customer" ? "active" : ""}`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setRole("provider")}
            className={`auth-role-btn ${role === "provider" ? "active" : ""}`}
          >
           Provider
          </button>
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`auth-role-btn ${role === "admin" ? "active" : ""}`}
          >
           Admin
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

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

          <div className="auth-input-group">
            <label className="auth-label">Password</label>
            <input
              type="password"
              placeholder="******"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="auth-input"
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <Link to="/forgot-password" className="auth-link" style={{ fontSize: "13px" }}>
             ?Forgot your password
            </Link>
          </div>

          <button type="submit" className="auth-submit-btn">
           Login
          </button>
        </form>

        <p className="auth-footer">
         Don't have an account?{" "}
          <Link to="/signup" className="auth-link">
           Create new account
          </Link>
        </p>
      </div>
    </div>
  );
}
