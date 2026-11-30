import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tag, ArrowRight, CheckCircle } from "lucide-react";
import api from "../services/api";

const CATEGORIES = [
  { id: "Garlic", label: "Garlic", desc: "Agri-Commodity & Cured Garlic Bulbs" },
  { id: "Kota Stone", label: "Kota Stone", desc: "Calibrated Limestone & Flooring" },
  { id: "Kota Doria", label: "Kota Doria", desc: "Handloom Sarees & Fabrics" },
  { id: "Sandstone", label: "Sandstone", desc: "Architectural Facades & Landscaping" },
  { id: "Electronics", label: "Electronics", desc: "Consumer Electronics & Lifestyle" },
  { id: "Fashion", label: "Fashion", desc: "Apparel & Accessories" },
  { id: "General", label: "General", desc: "Multi-Category Products" },
];

export default function SelectCategory() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(
    localStorage.getItem("user_product_category") || "Garlic"
  );
  const [saving, setSaving] = useState(false);

  const handleContinue = async () => {
    setSaving(true);
    try {
      await api.put("/auth/category", { productCategory: selected });
    } catch (_) {
      // Continue even if offline; localStorage still holds the selection
    } finally {
      localStorage.setItem("user_product_category", selected);
      setSaving(false);
      navigate("/companies?create=1");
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
          maxWidth: "560px",
          padding: "2rem 1.5rem",
          background: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "var(--primary-light)",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "0.65rem",
            }}
          >
            <Tag size={22} />
          </div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.25rem" }}>
            Select Your Product Category
          </h1>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            Choose the category for your company profile and products.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "0.65rem",
            marginBottom: "1.5rem",
          }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selected === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelected(cat.id)}
                style={{
                  textAlign: "left",
                  padding: "0.85rem",
                  borderRadius: "12px",
                  border: isSelected
                    ? "2px solid var(--primary)"
                    : "1px solid var(--border-subtle)",
                  background: isSelected ? "var(--primary-light)" : "var(--bg-surface, #f8fafc)",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 800, fontSize: "0.92rem", color: "var(--text-primary)" }}>
                    {cat.label}
                  </span>
                  {isSelected && <CheckCircle size={16} color="var(--primary)" />}
                </div>
                <div style={{ fontSize: "0.73rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.3 }}>
                  {cat.desc}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleContinue}
          disabled={saving}
          className="btn btn-primary"
          style={{
            width: "100%",
            justifyContent: "center",
            padding: "0.85rem",
            fontSize: "0.95rem",
          }}
        >
          {saving ? "Saving..." : "Continue to Company Profile"}
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
