import React from "react";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div
      className="card"
      style={{
        textAlign: "center",
        padding: "2.25rem 1.25rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.65rem",
      }}
    >
      {Icon && (
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            background: "var(--primary-light)",
            color: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={22} />
        </div>
      )}
      <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700 }}>{title}</h3>
      {description && (
        <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "380px" }}>
          {description}
        </p>
      )}
      {action && <div style={{ marginTop: "0.5rem" }}>{action}</div>}
    </div>
  );
}
