import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Lock, Mail, User, Phone } from "lucide-react";
import api from "../services/api";

export default function AdminLogin({ onLoginSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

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
        const res = await api.post("/auth/register", {
          username: username.trim(),
          name: username.trim(),
          phone: phone.trim(),
          email: email.trim(),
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
        setError(res.data?.message || "Invalid username or password.");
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
      }}
    >
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "440px",
          padding: "2rem 1.75rem",
          background: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "var(--shadow-lg)",
          borderRadius: "var(--radius-xl)",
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
              : "Login with your username and password."}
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
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Phone Number
                </label>
                <div style={{ position: "relative" }}>
                  <Phone size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                  <input
                    type="tel"
                    required
                    className="input-field"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: "100%", paddingLeft: "2.35rem" }}
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
              Username
            </label>
            <div style={{ position: "relative" }}>
              <User size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="text"
                required
                className="input-field"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: "100%", paddingLeft: "2.35rem" }}
              />
            </div>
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
      </div>
    </div>
  );
}
