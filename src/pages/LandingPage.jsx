import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Building2,
  QrCode,
  FileText,
  Palette,
  ArrowRight,
  CheckCircle2,
  Layers,
  Download,
  Globe,
  ShieldCheck,
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login");
  };

  return (
    <div
      className="landing-root"
      style={{
        minHeight: "100vh",
        background: "#f8faf9",
        color: "#0f172a",
        fontFamily: "inherit",
        overflowX: "hidden",
      }}
    >
      <style>{`
        .landing-root button {
          transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
        }
        .landing-root button:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(22, 101, 52, 0.16);
        }
        .landing-root .card {
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .landing-root .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
          border-color: rgba(22, 101, 52, 0.35);
        }
        @media (max-width: 640px) {
          .landing-nav-inner { padding: 0.7rem 0.95rem !important; gap: 0.5rem !important; }
          .landing-header-sub { display: none !important; }
          .landing-features-link { display: none !important; }
          .landing-hero { padding: 1.75rem 0.95rem 2.25rem !important; }
          .landing-hero-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .landing-cta-row { flex-direction: column !important; align-items: stretch !important; }
          .landing-cta-row > button,
          .landing-cta-row > a { width: 100% !important; justify-content: center !important; text-align: center !important; }
          .landing-preview-card { padding: 1rem !important; border-radius: 16px !important; }
          .landing-metrics-grid { gap: 0.4rem !important; }
          .landing-metrics-grid > div { padding: 0.5rem 0.35rem !important; }
          .landing-section { padding: 2rem 0.95rem !important; }
          .landing-workflow-wrap { padding: 0.5rem 0.95rem 2.25rem !important; }
          .landing-workflow-card { padding: 1.5rem 1.1rem !important; border-radius: 18px !important; gap: 1.25rem !important; grid-template-columns: 1fr !important; }
          .landing-workflow-btn { max-width: 100% !important; }
        }
      `}</style>
      {/* Top Navigation */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255, 255, 255, 0.86)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(15, 23, 42, 0.07)",
        }}
      >
        <div
          className="landing-nav-inner"
          style={{
            maxWidth: "1160px",
            margin: "0 auto",
            padding: "0.85rem 1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #12261e, #255240)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "0.98rem",
                letterSpacing: "0.5px",
                boxShadow: "0 6px 16px rgba(18, 38, 30, 0.25)",
              }}
            >
              CB
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1.02rem", lineHeight: 1.1 }}>
                Catalogue Builder
              </div>
              <div className="landing-header-sub" style={{ fontSize: "0.7rem", color: "#475569", fontWeight: 600 }}>
                Multi-Channel E-Commerce SaaS Studio
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <a
              href="#features"
              className="landing-features-link"
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#475569",
                textDecoration: "none",
                padding: "0.4rem 0.6rem",
              }}
            >
              Features
            </a>
            <button
              type="button"
              className="landing-workflow-btn"
              onClick={handleGetStarted}
              style={{
                background: "linear-gradient(135deg, #12261e, #244e3d)",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                padding: "0.58rem 1.15rem",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                boxShadow: "0 4px 14px rgba(18, 38, 30, 0.24)",
              }}
            >
              { "Login" }
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="landing-hero"
        style={{
          position: "relative",
          background:
            "radial-gradient(circle at 18% 15%, rgba(16, 185, 129, 0.12) 0%, transparent 45%), radial-gradient(circle at 85% 25%, rgba(245, 158, 11, 0.10) 0%, transparent 40%), linear-gradient(180deg, #eef5f1 0%, #f8faf9 100%)",
          padding: "3rem 1.25rem 3.5rem",
        }}
      >
        <div
          className="landing-hero-grid"
          style={{
            maxWidth: "1160px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "2.5rem",
            alignItems: "center",
          }}
        >
          {/* Left Copy */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                background: "#ffffff",
                color: "#12261e",
                border: "1px solid rgba(18, 38, 30, 0.14)",
                borderRadius: "99px",
                padding: "0.35rem 0.9rem",
                fontSize: "0.74rem",
                fontWeight: 800,
                letterSpacing: "0.04em",
                marginBottom: "1.15rem",
                boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
              }}
            >
              <Sparkles size={14} color="#059669" />
              ODOP DIGITAL STOREFRONTS & PDF STUDIO
            </div>

            <h1
              style={{
                fontSize: "clamp(2rem, 4.2vw, 3.2rem)",
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: "#0f172a",
                marginBottom: "1rem",
              }}
            >
              Turn Your Products Into{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #12261e, #059669)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Designer Catalogues
              </span>
            </h1>

            <p
              style={{
                fontSize: "1.03rem",
                color: "#475569",
                lineHeight: 1.65,
                marginBottom: "1.75rem",
                maxWidth: "540px",
              }}
            >
              Build multi-company digital storefronts, smart QR portals, and
              print-ready A4 PDF catalogues with 41+ customizable layouts—in
              minutes.
            </p>

            <div
              className="landing-cta-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                flexWrap: "wrap",
                marginBottom: "1.75rem",
              }}
            >
              <button
                type="button"
                onClick={handleGetStarted}
                style={{
                  background: "linear-gradient(135deg, #12261e, #244e3d)",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "0.92rem 1.75rem",
                  fontSize: "0.98rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  boxShadow: "0 12px 28px rgba(18, 38, 30, 0.28)",
                }}
              >
                Get Started — Login
                <ArrowRight size={18} />
              </button>

              <a
                href="#features"
                style={{
                  background: "#ffffff",
                  color: "#12261e",
                  border: "1px solid #cbd5e1",
                  borderRadius: "12px",
                  padding: "0.9rem 1.45rem",
                  fontSize: "0.94rem",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Explore Features
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}
            >
              {[
                "41+ Layouts",
                "Instant QR Codes",
                "High-DPI A4 PDF",
                "Live Share Link",
              ].map((pill) => (
                <span
                  key={pill}
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#334155",
                    background: "rgba(255, 255, 255, 0.85)",
                    border: "1px solid rgba(15, 23, 42, 0.08)",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "99px",
                  }}
                >
                  ✓ {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Visual Studio Preview Card */}
          <div
            className="landing-preview-card"
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              padding: "1.25rem",
              border: "1px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 24px 50px rgba(15, 23, 42, 0.10)",
            }}
          >
            {/* Mock Browser Top */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "0.85rem",
                borderBottom: "1px solid #f1f5f9",
                marginBottom: "1rem",
              }}
            >
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f87171" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34d399" }} />
              </div>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#059669",
                  background: "#ecfdf5",
                  padding: "0.2rem 0.65rem",
                  borderRadius: "99px",
                }}
              >
                ● Live Studio Preview
              </span>
            </div>

            {/* Mock Catalogue Cover */}
            <div
              style={{
                background: "linear-gradient(135deg, #12261e 0%, #1f4435 100%)",
                borderRadius: "16px",
                padding: "1.5rem",
                color: "#ffffff",
                marginBottom: "0.9rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: "#6ee7b7",
                  marginBottom: "0.45rem",
                }}
              >
                ONE DISTRICT ONE PRODUCT • 2026 EDITION
              </div>
              <div style={{ fontSize: "1.35rem", fontWeight: 900, lineHeight: 1.2, marginBottom: "0.45rem" }}>
                Artisan & Export Product Catalogue
              </div>
              <div style={{ fontSize: "0.8rem", color: "#d1fae5", marginBottom: "1.1rem" }}>
                Curated Specifications • Pricing • Instant QR Ordering
              </div>

              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <div
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: "10px",
                    padding: "0.5rem 0.75rem",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <QrCode size={14} color="#6ee7b7" />
                  Digital Profile QR
                </div>
                <div
                  style={{
                    background: "#6ee7b7",
                    color: "#0f172a",
                    borderRadius: "10px",
                    padding: "0.5rem 0.75rem",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <Download size={14} />
                  Export A4 PDF
                </div>
              </div>
            </div>

            {/* Bottom Mini Metrics */}
            <div
              className="landing-metrics-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.6rem",
                textAlign: "center",
              }}
            >
              {[
                { k: "41+", v: "Layouts" },
                { k: "6", v: "QR Types" },
                { k: "300 DPI", v: "Print PDF" },
              ].map((m) => (
                <div
                  key={m.v}
                  style={{
                    background: "#f8fafc",
                    borderRadius: "10px",
                    padding: "0.55rem 0.4rem",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div style={{ fontWeight: 900, fontSize: "0.95rem", color: "#12261e" }}>{m.k}</div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748b" }}>{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industry Categories Strip */}
      <section
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "0.5rem 1.25rem 2rem",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "0.76rem", fontWeight: 800, color: "#64748b", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
          BUILT FOR EVERY PRODUCT CATEGORY
        </div>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.55rem" }}>
          {[
            "Kota Doria Handlooms",
            "Stone & Limestone",
            "Agri & Garlic Exports",
            "Textiles & Apparel",
            "Electronics & Lifestyle",
            "Handicrafts & Decor",
          ].map((cat) => (
            <span
              key={cat}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                borderRadius: "99px",
                padding: "0.4rem 0.9rem",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "2rem 1.25rem 3rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
              fontWeight: 900,
              color: "#0f172a",
              marginBottom: "0.45rem",
            }}
          >
            Everything You Need to Publish
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.96rem" }}>
            Designed for manufacturers, exporters, and ODOP brands.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            {
              icon: Building2,
              title: "Multi-Company Profiles",
              desc: "Manage brand logos, GST details, district tags, and product banks for every company.",
              color: "#12261e",
              bg: "#e6f4ed",
            },
            {
              icon: Palette,
              title: "41+ Dynamic Templates",
              desc: "Switch layouts, color palettes, and customize text or product photos live in-place.",
              color: "#6d28d9",
              bg: "#f3e8ff",
            },
            {
              icon: QrCode,
              title: "Instant QR Storefronts",
              desc: "Generate scannable QR codes for Digital Profile, WhatsApp, Instagram, and custom URLs.",
              color: "#b45309",
              bg: "#fef3c7",
            },
            {
              icon: FileText,
              title: "Print-Ready A4 PDFs",
              desc: "Export crisp, high-DPI A4 PDF catalogues or share a live interactive web link.",
              color: "#0369a1",
              bg: "#e0f2fe",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  borderRadius: "18px",
                  padding: "1.4rem",
                  boxShadow: "0 6px 22px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: feat.bg,
                    color: feat.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={21} />
                </div>
                <div style={{ fontWeight: 800, fontSize: "1.03rem", color: "#0f172a" }}>
                  {feat.title}
                </div>
                <div style={{ fontSize: "0.87rem", color: "#475569", lineHeight: 1.55 }}>
                  {feat.desc}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works CTA */}
      <section
        className="landing-workflow-wrap"
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "1rem 1.25rem 3.5rem",
        }}
      >
        <div
          className="landing-workflow-card"
          style={{
            background: "linear-gradient(135deg, #12261e 0%, #1d3f31 100%)",
            color: "#ffffff",
            borderRadius: "24px",
            padding: "2.4rem 1.65rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "1.75rem",
            alignItems: "center",
            boxShadow: "0 20px 44px rgba(18, 38, 30, 0.22)",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "#6ee7b7",
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.06em",
                marginBottom: "0.6rem",
              }}
            >
              <Layers size={14} />
              SIMPLE 3-STEP WORKFLOW
            </div>
            <h3 style={{ fontSize: "1.55rem", fontWeight: 900, marginBottom: "0.6rem" }}>
              From Product List to Published Catalogue
            </h3>
            <p style={{ color: "#cbd5e1", fontSize: "0.89rem", lineHeight: 1.6 }}>
              Sign in to access your company workspace, select products, and
              export your catalogue in seconds.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              "1. Select or create your Company Profile",
              "2. Connect QR links & choose Products",
              "3. Pick a Template, Customize & Export PDF",
            ].map((step) => (
              <div
                key={step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  background: "rgba(255, 255, 255, 0.08)",
                  padding: "0.78rem 1rem",
                  borderRadius: "12px",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={17} color="#6ee7b7" style={{ flexShrink: 0 }} />
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.65rem" }}>
            <button
              type="button"
              className="landing-workflow-btn"
              onClick={handleGetStarted}
              style={{
                background: "#6ee7b7",
                color: "#0f172a",
                border: "none",
                borderRadius: "12px",
                padding: "0.95rem 1.75rem",
                fontSize: "0.96rem",
                fontWeight: 800,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                width: "100%",
                justifyContent: "center",
                maxWidth: "260px",
              }}
            >
              Login Now
              <ArrowRight size={17} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.75rem", color: "#a7f3d0" }}>
              <ShieldCheck size={14} />
              <span>Secure Multi-Company Workspace</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(15, 23, 42, 0.08)",
          padding: "1.35rem",
          textAlign: "center",
          fontSize: "0.8rem",
          color: "#64748b",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        <Globe size={14} />
        <span>Catalogue Builder Studio • ODOP Digital Storefronts & PDF Generator</span>
      </footer>
    </div>
  );
}
