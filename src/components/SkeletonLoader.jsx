import React from "react";

export default function SkeletonLoader({ cards = 3 }) {
  return (
    <div style={{ padding: "1.25rem", maxWidth: "1100px", margin: "0 auto", width: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Header skeleton */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
        <div className="skeleton-box" style={{ height: "28px", width: "45%" }} />
        <div className="skeleton-box" style={{ height: "34px", width: "120px", borderRadius: "8px" }} />
      </div>

      {/* Card grid skeleton */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
        {Array.from({ length: cards }).map((_, idx) => (
          <div
            key={idx}
            className="card"
            style={{
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              borderRadius: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div className="skeleton-box" style={{ width: "44px", height: "44px", borderRadius: "10px", flexShrink: 0 }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <div className="skeleton-box" style={{ height: "16px", width: "70%" }} />
                <div className="skeleton-box" style={{ height: "12px", width: "50%" }} />
              </div>
            </div>
            <div className="skeleton-box" style={{ height: "12px", width: "90%" }} />
            <div className="skeleton-box" style={{ height: "36px", width: "100%", borderRadius: "8px" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
