import React, { useEffect, useState } from "react";
import { Mail, Package, MapPin, User } from "lucide-react";
import api from "../services/api";
import SkeletonLoader from "../components/SkeletonLoader";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api
      .get("/auth/profile")
      .then((res) => {
        if (mounted && res.data?.profile) {
          setProfile(res.data.profile);
        }
      })
      .catch(() => {
        const stored = (() => {
          try {
            return JSON.parse(localStorage.getItem("user_profile") || "{}");
          } catch {
            return {};
          }
        })();
        const cat = localStorage.getItem("user_product_category") || stored.productCategory || "General";
        const low = cat.toLowerCase();
        const loc =
          stored.district ||
          stored.location ||
          (low.includes("garlic")
            ? "Baran, Rajasthan"
            : low.includes("kota stone")
            ? "Jhalawar, Rajasthan"
            : low.includes("sand")
            ? "Bundi, Rajasthan"
            : low.includes("doria")
            ? "Kota, Rajasthan"
            : "Rajasthan");
        if (mounted) {
          setProfile({
            email: localStorage.getItem("admin_email") || stored.email || "Not set",
            productCategory: cat,
            location: loc,
          });
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <SkeletonLoader cards={1} />;

  const initial = (profile?.email || "U").trim().charAt(0).toUpperCase();

  const items = [
    { icon: Mail, label: "Email Address", value: profile?.email || "—" },
    { icon: Package, label: "Product Category", value: profile?.productCategory || "—" },
    { icon: MapPin, label: "Product Location", value: profile?.location || "—" },
  ];

  return (
    <div style={{ maxWidth: "560px", margin: "1.5rem auto 5rem", padding: "0 1rem" }}>
      <div
        className="card"
        style={{
          padding: 0,
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid var(--border-subtle)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.08)",
          background: "var(--bg-surface)",
        }}
      >
        {/* Top Gradient Banner */}
        <div
          style={{
            height: "92px",
            background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-hover, #2d6a4f) 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.1)",
              top: "-50px",
              right: "-30px",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              bottom: "-40px",
              left: "24px",
            }}
          />
        </div>

        {/* Avatar & Title */}
        <div style={{ padding: "0 1.5rem 1.5rem", marginTop: "-36px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "14px", marginBottom: "1.25rem" }}>
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "18px",
                background: "var(--bg-surface)",
                border: "3px solid var(--bg-surface)",
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "15px",
                  background: "var(--primary-light, rgba(58, 90, 64, 0.14))",
                  color: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.65rem",
                  fontWeight: 800,
                }}
              >
                {initial || <User size={28} />}
              </div>
            </div>
            <div style={{ paddingBottom: "4px", minWidth: 0 }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.01em",
                }}
              >
                User Profile
              </h2>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500, marginTop: "2px" }}>
                Account &amp; Catalogue Details
              </div>
            </div>
          </div>

          {/* Profile Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "0.85rem 1rem",
                    borderRadius: "12px",
                    background: "var(--bg-surface-elevated)",
                    border: "1px solid var(--border-subtle)",
                    transition: "border-color 0.2s ease, transform 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "10px",
                      background: "var(--primary-light, rgba(58, 90, 64, 0.14))",
                      color: "var(--primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        marginTop: "2px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
