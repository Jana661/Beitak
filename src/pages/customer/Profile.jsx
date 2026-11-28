import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [fullName, setFullName] = useState(user?.fullName || "sarah27osama");
  const [email, setEmail] = useState(user?.email || "sarah27osama@gmail.com");
  const [phone, setPhone] = useState(user?.phone || "01012345678");
  const [address, setAddress] = useState(user?.address || "Smouha, Alexandria");
  const [saved, setSaved] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({ avatar, fullName, email, phone, address });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="profile-full-card">
      <div className="customer-card-header" style={{ marginBottom: "24px" }}>
        <h3 className="customer-card-title" style={{ fontSize: "20px" }}>
          My Profile Settings
        </h3>
      </div>

      {saved && (
        <div
          style={{
            backgroundColor: "#ecfdf5",
            color: "#059669",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "20px",
            border: "1px solid #a7f3d0",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          Profile updated successfully!
        </div>
      )}

      <form onSubmit={handleSave}>
        {/* شريط الصورة الشخصية بالأزرق الخفيف */}
        <div className="profile-avatar-banner">
          <div
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "50%",
              backgroundColor: "#dbeafe",
              border: "2px solid #93c5fd",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: "800",
              color: "#1d4ed8",
              flexShrink: 0,
            }}
          >
            {avatar ? (
              <img
                src={avatar}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              fullName.charAt(0).toUpperCase()
            )}
          </div>

          <div>
            <h4 style={{ margin: "0 0 6px 0", fontSize: "16px", color: "#0f172a" }}>
              {fullName}
            </h4>
            <label
              htmlFor="customer-avatar-upload"
              className="btn-outline"
              style={{
                cursor: "pointer",
                display: "inline-block",
                borderColor: "#93c5fd",
                color: "#1d4ed8",
              }}
            >
              Change Photo
            </label>
            <input
              id="customer-avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
            <p style={{ fontSize: "12px", color: "#64748b", margin: "6px 0 0 0" }}>
              JPG, PNG or WEBP (Max 2MB)
            </p>
          </div>
        </div>

        {/* شبكة الحقول منظمة في عمودين بملء العرض */}
        <div className="profile-form-grid">
          <div className="profile-field">
            <label>Full Name</label>
            <input
              type="text"
              className="profile-soft-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <input
              type="email"
              className="profile-soft-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="profile-field">
            <label>Phone Number</label>
            <input
              type="text"
              className="profile-soft-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="profile-field">
            <label>Home Address (Alexandria)</label>
            <input
              type="text"
              className="profile-soft-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>
        </div>

        <div style={{ marginTop: "28px", display: "flex", justifyContent: "flex-end" }}>
          <button
            type="submit"
            className="customer-primary-btn"
            style={{ padding: "12px 28px", fontSize: "15px" }}
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}