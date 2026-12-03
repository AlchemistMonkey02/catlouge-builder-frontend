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

  return (
    <div style={{ maxWidth: "520px", margin: "1.5rem auto", padding: "0 1rem" }}>
      <div className="card" style={{ padding: "1.5rem", borderRadius: "14px", display: "flex", flexDirection: "column", gap: "1.1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.85rem" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--primary)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={20} />
          </div>
          <h2 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800, color: "var(--text-primary)" }}>
            User Profile
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0.75rem", borderRadius: "10px", background: "var(--bg-surface-elevated)", border: "1px solid var(--border-medium)" }}>
            <Mail size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Email</div>
              <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis" }}>{profile?.email || "—"}</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0.75rem", borderRadius: "10px", background: "var(--bg-surface-elevated)", border: "1px solid var(--border-medium)" }}>
            <Package size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Product Category</div>
              <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary)" }}>{profile?.productCategory || "—"}</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0.75rem", borderRadius: "10px", background: "var(--bg-surface-elevated)", border: "1px solid var(--border-medium)" }}>
            <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Product Location</div>
              <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary)" }}>{profile?.location || "—"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
