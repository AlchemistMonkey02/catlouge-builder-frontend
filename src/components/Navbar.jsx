import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Building2,
  FileText,
  ShieldCheck,
  Sun,
  Moon,
  Palette,
  Camera,
  Layers,
  LogOut,
  User,
} from "lucide-react";

const THEMES = [
  { id: "light", label: "Light", title: "Studio Light", icon: Sun, dot: "#4f46e5" },
  { id: "warm", label: "Warm", title: "Warm Luxe", icon: Palette, dot: "#d97706" },
  { id: "slate", label: "Slate", title: "Nordic Slate", icon: Layers, dot: "#2563eb" },
  { id: "forest", label: "Forest", title: "Earthy Forest Hues", icon: Layers, dot: "#588157" },
  { id: "dark", label: "Dark", title: "Obsidian Dark", icon: Moon, dot: "#818cf8" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    localStorage.removeItem("token");
    localStorage.removeItem("admin_logged_in");
    localStorage.removeItem("user_profile");
    localStorage.removeItem("user_product_category");
    localStorage.removeItem("user_product_district");
    localStorage.removeItem("last_selected_company_id");
    navigate("/login");
  };

  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem("app_theme") || "light";
  });

  useEffect(() => {
    const applyTheme = () => {
      if (window.innerWidth <= 768) {
        document.documentElement.setAttribute("data-theme", "forest");
      } else {
        document.documentElement.setAttribute("data-theme", currentTheme);
      }
    };
    applyTheme();
    localStorage.setItem("app_theme", currentTheme);
    window.addEventListener("resize", applyTheme);
    return () => window.removeEventListener("resize", applyTheme);
  }, [currentTheme]);

  const navLinks = [
    { to: "/companies", label: "Company Profiles", icon: Building2 },
    // AI Photo Studio commented out
    // { to: "/ai-studio", label: "AI Photo Studio", icon: Camera, aiBadge: true },
    { to: "/pdf-generator", label: "PDF Catalogue Studio", icon: FileText },
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <>
    <header className="header-nav no-print">
      <div style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}>
        <Link to="/companies" className="header-brand" style={{ gap: "0.65rem" }}>
          <div
            className="brand-icon-box"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M4 5.5C4 4.67157 4.67157 4 5.5 4H10.5C11.3284 4 12 4.67157 12 5.5V19.5C12 18.6716 11.3284 18 10.5 18H5.5C4.67157 18 4 17.3284 4 16.5V5.5Z"
                fill="white"
                fillOpacity="0.92"
              />
              <path
                d="M20 5.5C20 4.67157 19.3284 4 18.5 4H13.5C12.6716 4 12 4.67157 12 5.5V19.5C12 18.6716 12.6716 18 13.5 18H18.5C19.3284 18 20 17.3284 20 16.5V5.5Z"
                fill="white"
                fillOpacity="0.65"
              />
              <circle cx="16" cy="9" r="1.5" fill="white" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
            <span className="brand-title" style={{ fontSize: "1.02rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Catalogue Studio
            </span>
            <span
              style={{
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "var(--primary)",
                textTransform: "uppercase",
              }}
            >
              Pro Suite
            </span>
          </div>
        </Link>

        <nav className="nav-tabs">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.to ||
              (item.to === "/companies" && location.pathname.startsWith("/companies"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-tab-item ${isActive ? "active" : ""}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {item.aiBadge && (
                  <span
                    style={{
                      background: "linear-gradient(135deg, #4338ca 0%, #be185d 100%)",
                      color: "#ffffff",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      padding: "1px 6px",
                      borderRadius: "var(--radius-full)",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    AI Vision
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="topbar-right">
        {/* COMPACT SLEEK THEME SWITCHER */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: "var(--bg-surface-elevated)",
            padding: "3px",
            borderRadius: "var(--radius-full)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
          }}
        >
          {THEMES.map((thm) => {
            const isSelected = currentTheme === thm.id;
            const Icon = thm.icon;
            return (
              <button
                key={thm.id}
                type="button"
                className="theme-pill-btn"
                onClick={() => setCurrentTheme(thm.id)}
                title={`Switch to ${thm.title}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "5px 10px",
                  borderRadius: "var(--radius-full)",
                  border: isSelected ? "1px solid var(--border-subtle)" : "1px solid transparent",
                  background: isSelected ? "var(--bg-surface)" : "transparent",
                  color: isSelected ? "var(--text-primary)" : "var(--text-muted)",
                  fontWeight: isSelected ? 700 : 500,
                  fontSize: "0.80rem",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                  boxShadow: isSelected ? "var(--shadow-sm)" : "none",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: thm.dot,
                    display: "inline-block",
                  }}
                />
                <span>{thm.label}</span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.35rem 0.75rem",
            borderRadius: "var(--radius-full)",
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            fontSize: "0.8rem",
            color: "var(--success)",
            fontWeight: 700,
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              backgroundColor: "var(--success)",
              display: "inline-block",
            }}
          />
          <span>Studio Ready</span>
        </div>

        <button
          type="button"
          className="navbar-logout-btn"
          onClick={handleLogout}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            cursor: "pointer",
            fontSize: "0.84rem",
            fontWeight: 600,
            padding: "0.38rem 0.75rem",
            borderRadius: "8px",
            color: "#dc2626",
            border: "1px solid transparent",
            background: "transparent",
            transition: "all var(--transition-fast)",
          }}
          title="Sign out"
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>
      </div>
    </header>

    <nav className="mobile-bottom-nav no-print" aria-label="Mobile Navigation">
      <Link
        to="/companies"
        className={`mobile-nav-item ${location.pathname.startsWith("/companies") ? "active" : ""}`}
      >
        <Building2 size={18} />
        <span>Companies</span>
      </Link>
      <Link
        to="/pdf-generator"
        className={`mobile-nav-item ${location.pathname.startsWith("/pdf") ? "active" : ""}`}
      >
        <FileText size={18} />
        <span>PDF Studio</span>
      </Link>
      <Link
        to="/profile"
        className={`mobile-nav-item ${location.pathname.startsWith("/profile") ? "active" : ""}`}
      >
        <User size={18} />
        <span>Profile</span>
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="mobile-nav-item"
        style={{ color: "#dc2626", background: "transparent", border: "none" }}
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </nav>

    {showLogoutConfirm && (
      <div
        className="no-print"
        onClick={() => setShowLogoutConfirm(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "min(92vw, 360px)",
            background: "var(--bg-surface)",
            color: "var(--text-primary)",
            borderRadius: "16px",
            border: "1px solid var(--border-medium)",
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.22)",
            padding: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "12px",
                background: "rgba(220, 38, 38, 0.12)",
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <LogOut size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1rem" }}>Confirm Logout</div>
              <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                Are you sure you want to log out of your studio session?
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.65rem", justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setShowLogoutConfirm(false)}
              style={{ flex: 1, minHeight: 40, fontWeight: 700 }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={confirmLogout}
              style={{
                flex: 1,
                minHeight: 40,
                fontWeight: 700,
                background: "#dc2626",
                color: "#ffffff",
                border: "none",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
