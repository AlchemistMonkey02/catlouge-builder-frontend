import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Lock, Mail, User, Phone } from "lucide-react";
import api from "../services/api";

export default function AdminLogin({ onLoginSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "register" | "forgot"
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("admin_logged_in") === "true" && Boolean(localStorage.getItem("token"));
    if (isLoggedIn) {
      navigate("/companies", { replace: true });
    }
  }, [navigate]);

  const saveSessionAndRedirect = (userData, isNewSignup = false) => {
    localStorage.setItem("token", userData.token);
    localStorage.setItem("admin_logged_in", "true");
    localStorage.setItem("admin_name", userData.username || userData.name || "User");
    localStorage.setItem("admin_email", userData.email || "");
    localStorage.setItem("user_product_category", userData.productCategory || "");
    localStorage.setItem("user_profile", JSON.stringify(userData));
    if (onLoginSuccess) onLoginSuccess();
    if (isNewSignup) {
      navigate("/select-category");
    } else {
      navigate("/companies");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        const trimmedEmail = email.trim();
        const trimmedPhone = phone.trim();
        const trimmedUser = username.trim();
        const phoneDigits = trimmedPhone.replace(/\D/g, "");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedEmail.length > 100) {
          setError("Please enter a valid email address (max 100 characters).");
          setLoading(false);
          return;
        }
        if (phoneDigits.length !== 10) {
          setError("Please enter a valid 10-digit phone number.");
          setLoading(false);
          return;
        }
        if (!/^[a-zA-Z0-9._-]{3,30}$/.test(trimmedUser)) {
          setError("Username must be 3–30 characters (letters, numbers, ., _, - only).");
          setLoading(false);
          return;
        }
        if (password.length < 6 || password.length > 64) {
          setError("Password must be between 6 and 64 characters.");
          setLoading(false);
          return;
        }

        const res = await api.post("/auth/register", {
          username: trimmedUser,
          name: trimmedUser,
          phone: trimmedPhone,
          email: trimmedEmail,
          password,
        });
        if (res.data?.success && res.data?.data?.token) {
          saveSessionAndRedirect(res.data.data, true);
          return;
        }
        setError(res.data?.message || "Registration failed.");
      } else {
        const res = await api.post("/auth/login", {
          username: username.trim(),
          email: username.trim(),
          password,
        });
        if (res.data?.success && res.data?.data?.token) {
          saveSessionAndRedirect(res.data.data, false);
          return;
        }
        setError(res.data?.message || "Invalid username/email or password.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Authentication failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
        position: "relative",
        overflow: "hidden",
        background: "radial-gradient(circle at top center, rgba(22, 101, 52, 0.12) 0%, transparent 62%)",
      }}
    >
      <style>{`
        @keyframes authFloatSlow {
          0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
          50% { transform: translateY(-14px) translateX(8px) scale(1.04); }
        }
        @keyframes authFloatReverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(12px) rotate(4deg); }
        }
        @keyframes authDashFlow {
          to { stroke-dashoffset: -56; }
        }
        .auth-svg-float-1 { animation: authFloatSlow 6s ease-in-out infinite; transform-origin: center; }
        .auth-svg-float-2 { animation: authFloatReverse 7.5s ease-in-out infinite; transform-origin: center; }
        .auth-svg-dash { animation: authDashFlow 4s linear infinite; }
      `}</style>

      {/* Animated Background Orbs & Vector Graphics */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-80px",
            left: "-80px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(22, 101, 52, 0.16) 0%, transparent 70%)",
            animation: "authFloatSlow 7s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-90px",
            right: "-70px",
            width: "340px",
            height: "340px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34, 139, 59, 0.14) 0%, transparent 70%)",
            animation: "authFloatReverse 8.5s ease-in-out infinite",
          }}
        />
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: "absolute", inset: 0, opacity: 0.28 }}
        >
          <path
            className="auth-svg-dash"
            d="M-40 160 Q 260 40 540 160 T 1240 120"
            fill="none"
            stroke="#166534"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            className="auth-svg-dash"
            d="M-40 680 Q 320 560 660 690 T 1240 620"
            fill="none"
            stroke="#228b3b"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />
          {/* Left: Open Catalogue Brochure Spread */}
          <g transform="translate(80, 210) rotate(-8)">
            <g className="auth-svg-float-1">
              <rect x="0" y="0" width="130" height="165" rx="10" fill="rgba(255,255,255,0.45)" stroke="#166534" strokeWidth="1.5" />
              <rect x="14" y="16" width="102" height="58" rx="6" fill="rgba(22,101,52,0.12)" stroke="#166534" strokeWidth="1.2" />
              <line x1="14" y1="90" x2="96" y2="90" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="14" y1="104" x2="78" y2="104" stroke="#166534" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
              <rect x="14" y="122" width="44" height="16" rx="8" fill="#166534" opacity="0.75" />
            </g>
          </g>
          {/* Right Top: Color Swatch Palette & Layout Card */}
          <g transform="translate(960, 145) rotate(10)">
            <g className="auth-svg-float-2">
              <rect x="0" y="0" width="140" height="95" rx="12" fill="rgba(255,255,255,0.45)" stroke="#166534" strokeWidth="1.5" />
              <circle cx="32" cy="34" r="14" fill="#166534" opacity="0.75" />
              <circle cx="68" cy="34" r="14" fill="#228b3b" opacity="0.75" />
              <circle cx="104" cy="34" r="14" fill="#8c5a2b" opacity="0.75" />
              <line x1="20" y1="68" x2="118" y2="68" stroke="#166534" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
          {/* Right Bottom: QR & PDF Export Card */}
          <g transform="translate(950, 500) rotate(-7)">
            <g className="auth-svg-float-1">
              <rect x="0" y="0" width="120" height="135" rx="12" fill="rgba(255,255,255,0.45)" stroke="#228b3b" strokeWidth="1.5" />
              <rect x="26" y="20" width="68" height="68" rx="6" fill="none" stroke="#166534" strokeWidth="1.5" />
              <rect x="34" y="28" width="18" height="18" fill="#166534" opacity="0.75" />
              <rect x="68" y="28" width="18" height="18" fill="#166534" opacity="0.75" />
              <rect x="34" y="62" width="18" height="18" fill="#166534" opacity="0.75" />
              <line x1="26" y1="108" x2="94" y2="108" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      <div
        className="card"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "440px",
          padding: "2.15rem 1.85rem",
          background: "var(--bg-card)",
          border: "1px solid rgba(22, 101, 52, 0.16)",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
          borderRadius: "18px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.35rem" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "var(--primary-light)",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "0.75rem",
            }}
          >
            <Sparkles size={26} />
          </div>
          <h1 style={{ fontSize: "1.45rem", fontWeight: 800, marginBottom: "0.25rem" }}>
            {mode === "register" ? "Create Your Account" : "Sign In to Studio"}
          </h1>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            {mode === "register"
              ? "Sign up with your email, phone, username & password."
              : "Login with your username or email and password."}
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.4rem",
            background: "var(--bg-surface, #f1f5f9)",
            padding: "4px",
            borderRadius: "10px",
            marginBottom: "1.25rem",
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            style={{
              padding: "0.5rem",
              borderRadius: "8px",
              border: "none",
              fontWeight: 700,
              fontSize: "0.85rem",
              cursor: "pointer",
              background: mode === "login" ? "var(--bg-card, #ffffff)" : "transparent",
              color: mode === "login" ? "var(--primary)" : "var(--text-secondary)",
              boxShadow: mode === "login" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            style={{
              padding: "0.5rem",
              borderRadius: "8px",
              border: "none",
              fontWeight: 700,
              fontSize: "0.85rem",
              cursor: "pointer",
              background: mode === "register" ? "var(--bg-card, #ffffff)" : "transparent",
              color: mode === "register" ? "var(--primary)" : "var(--text-secondary)",
              boxShadow: mode === "register" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
            }}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div
            style={{
              background: "#fef2f2",
              color: "#b91c1c",
              border: "1px solid #fecaca",
              borderRadius: "10px",
              padding: "0.65rem 0.85rem",
              fontSize: "0.82rem",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            {error}
          </div>
        )}

        {mode === "forgot" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                Registered Email Address
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  type="email"
                  required
                  className="input-field"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", paddingLeft: "2.35rem" }}
                />
              </div>
            </div>

            {otpSent && (
              <>
                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                    6-Digit OTP
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ width: "100%" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="Minimum 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={{ width: "100%" }}
                  />
                </div>
              </>
            )}

            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={async () => {
                setError("");
                setLoading(true);
                try {
                  if (!otpSent) {
                    const res = await api.post("/auth/forgot-password", { email: email.trim() });
                    setOtpSent(true);
                    alert(res.data?.otp ? `OTP sent! (Code: ${res.data.otp})` : "OTP sent to your email");
                  } else {
                    await api.post("/auth/reset-password", {
                      email: email.trim(),
                      otp: otp.trim(),
                      newPassword,
                    });
                    alert("Password updated successfully! Please login.");
                    setMode("login");
                    setOtpSent(false);
                    setOtp("");
                    setNewPassword("");
                  }
                } catch (err) {
                  setError(err.response?.data?.message || "Failed to process request");
                } finally {
                  setLoading(false);
                }
              }}
              style={{ width: "100%", justifyContent: "center" }}
            >
              {loading ? "Please wait..." : otpSent ? "Verify OTP & Update Password" : "Send OTP"}
            </button>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setError("");
                setOtpSent(false);
                setMode("login");
              }}
              style={{ width: "100%", justifyContent: "center" }}
            >
              Back to Login
            </button>
          </div>
        ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          {mode === "register" && (
            <>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                  <input
                    type="email"
                    required
                    className="input-field"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", paddingLeft: "2.35rem" }}
                  />
                </div>
                {email.length > 100 && (
                  <div style={{ fontSize: "0.72rem", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                    Email cannot exceed 100 characters ({email.length}/100).
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Phone Number
                </label>
                <div style={{ position: "relative" }}>
                  <Phone size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    className="input-field"
                    placeholder="Enter 10-digit phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: "100%", paddingLeft: "2.35rem" }}
                  />
                </div>
                {phone.length > 0 && /[^0-9]/.test(phone) && (
                  <div style={{ fontSize: "0.72rem", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                    Only digits (0–9) are allowed in phone number.
                  </div>
                )}
                {phone.replace(/\D/g, "").length > 10 && (
                  <div style={{ fontSize: "0.72rem", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                    Phone number cannot exceed 10 digits ({phone.replace(/\D/g, "").length}/10).
                  </div>
                )}
              </div>
            </>
          )}

          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
              {mode === "register" ? "Username" : "Username or Email"}
            </label>
            <div style={{ position: "relative" }}>
              <User size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="text"
                required
                className="input-field"
                placeholder={mode === "register" ? "Choose a username (3–30 chars)" : "Enter your username or email"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: "100%", paddingLeft: "2.35rem" }}
              />
            </div>
            {mode === "register" && username.length > 0 && /[^a-zA-Z0-9._-]/.test(username) && (
              <div style={{ fontSize: "0.72rem", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                Username can only contain letters, numbers, ., _, and - (no spaces or @).
              </div>
            )}
            {mode === "register" && username.length > 30 && (
              <div style={{ fontSize: "0.72rem", color: "#dc2626", marginTop: "4px", fontWeight: 600 }}>
                Username cannot exceed 30 characters ({username.length}/30).
              </div>
            )}
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="password"
                required
                minLength={6}
                className="input-field"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", paddingLeft: "2.35rem" }}
              />
            </div>
            {mode === "login" && (
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setOtpSent(false);
                    setMode("forgot");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--primary)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "0.8rem",
              fontSize: "0.95rem",
              marginTop: "0.25rem",
            }}
          >
            {loading
              ? "Please wait..."
              : mode === "register"
              ? "Sign Up & Continue"
              : "Login"}
            <ArrowRight size={17} />
          </button>
        </form>
        )}
      </div>
    </div>
  );
}
