import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";

export default function SignUp() {
  const navigate = useNavigate();

  // حالة لتحديد نوع الحساب: عميل أو مقدم خدمة
  const [role, setRole] = useState("customer");

  // حالة لتجميع بيانات الفورم في كائن واحد
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialty: "",
    password: "",
    confirmPassword: "",
  });

  // حالة لعرض رسائل الخطأ للمستخدم
  const [error, setError] = useState("");

  // تحديث قيمة الحقل اللي اليوزر بيكتب فيه حالياً
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // تنفيذ التسجيل عند الضغط على الزرار
  const handleSubmit = (e) => {
    e.preventDefault(); // منع إعادة تحميل الصفحة

    // 1. التأكد إن الحقول الأساسية مش فاضية
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    // 2. لو مقدم خدمة، لازم يختار تخصصه
    if (role === "provider" && !formData.specialty) {
      setError("Please select your specialty as a service provider.");
      return;
    }

    // 3. التأكد من طول وتطابق كلمة المرور
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    // 4. حفظ البيانات مؤقتاً لحين تفعيل الإيميل في الخطوة التالية
    const pendingUser = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      role,
      ...(role === "provider" && { specialty: formData.specialty }),
    };

    localStorage.setItem("beitak_pending_user", JSON.stringify(pendingUser));
    navigate("/verify-email");
  };

  return (
    <div className="auth-container" dir="rtl">
      <div className="auth-card">
        <h2 className="auth-title">Create an Account in BEITAK</h2>
        <p className="auth-subtitle">Sign up now and enjoy the best home maintenance services</p>

        {/* أزرار التبديل بين نوع الحساب */}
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
            Service Provider 
          </button>
        </div>

        {/* عرض رسالة الخطأ إن وجدت */}
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label className="auth-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="e.g., Sarah Ahmed"
              value={formData.fullName}
              onChange={handleChange}
              className="auth-input"
            />
          </div>

          <div className="auth-input-group">
            <label className="auth-label">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              className="auth-input"
            />
          </div>

          <div className="auth-input-group">
            <label className="auth-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="01xxxxxxxxx"
              value={formData.phone}
              onChange={handleChange}
              className="auth-input"
            />
          </div>

          {/* يظهر حقل التخصص فقط إذا كان الحساب لمقدم خدمة */}
          {role === "provider" && (
            <div className="auth-input-group">
              <label className="auth-label">Specialty</label>
              <select
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                className="auth-input"
              >
                <option value="">-- Select Specialty --</option>
                <option value="plumbing">Plumbing</option>
                <option value="electricity">Electricity</option>
                <option value="ac">AC Maintenance</option>
                <option value="carpentry">Carpentry</option>
                <option value="cleaning">Home Cleaning</option>
                <option value="appliance">Appliance Repair</option>
                <option value="gardening">Gardening</option>
                <option value="moving">Moving&Packing</option>
                <option value="painting">Painting</option>
              </select>
            </div>
          )}

          <div className="auth-input-group">
            <label className="auth-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="******"
              value={formData.password}
              onChange={handleChange}
              className="auth-input"
            />
          </div>

          <div className="auth-input-group">
            <label className="auth-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="******"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="auth-input"
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Have an account already?{" "}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}