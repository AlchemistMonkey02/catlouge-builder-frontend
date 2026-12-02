import React, { useEffect, useState } from "react";

export function showAppToast(message, type = "info") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("app:toast", {
      detail: {
        id: Date.now() + Math.random(),
        message: String(message ?? ""),
        type,
      },
    })
  );
}

export default function GlobalToast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (e) => {
      const detail = e.detail;
      if (!detail || !detail.message) return;
      setToasts((prev) => [...prev.slice(-3), detail]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== detail.id));
      }, 3600);
    };

    window.addEventListener("app:toast", handleToast);
    return () => window.removeEventListener("app:toast", handleToast);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        width: "min(92vw, 420px)",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
          style={{
            pointerEvents: "auto",
            background: "var(--primary, #166534)",
            color: "#ffffff",
            padding: "10px 14px",
            borderRadius: "10px",
            fontSize: "0.84rem",
            fontWeight: 600,
            boxShadow: "0 10px 28px rgba(15, 23, 42, 0.24)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <span style={{ lineHeight: 1.35 }}>{t.message}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setToasts((prev) => prev.filter((item) => item.id !== t.id));
            }}
            style={{
              background: "rgba(255, 255, 255, 0.18)",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.35)",
              borderRadius: "6px",
              padding: "3px 10px",
              fontSize: "0.75rem",
              fontWeight: 700,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            Okay
          </button>
        </div>
      ))}
    </div>
  );
}
