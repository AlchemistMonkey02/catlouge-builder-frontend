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

export function showAppConfirm(message) {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    window.dispatchEvent(
      new CustomEvent("app:confirm", {
        detail: {
          message: String(message ?? ""),
          resolve,
        },
      })
    );
  });
}

export default function GlobalToast() {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  useEffect(() => {
    const handleToast = (e) => {
      const detail = e.detail;
      if (!detail || !detail.message) return;
      setToasts((prev) => [...prev.slice(-3), detail]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== detail.id));
      }, 3600);
    };

    const handleConfirm = (e) => {
      if (e.detail) setConfirmState(e.detail);
    };

    window.addEventListener("app:toast", handleToast);
    window.addEventListener("app:confirm", handleConfirm);
    return () => {
      window.removeEventListener("app:toast", handleToast);
      window.removeEventListener("app:confirm", handleConfirm);
    };
  }, []);

  if (toasts.length === 0 && !confirmState) return null;

  return (
    <>
      {confirmState && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(3px)",
            zIndex: 100000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
          onClick={() => {
            confirmState.resolve(false);
            setConfirmState(null);
          }}
        >
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(92vw, 360px)",
              padding: "1.15rem 1.25rem",
              borderRadius: "14px",
              background: "var(--bg-surface, #ffffff)",
              border: "1px solid var(--border-medium, #cbd5e1)",
              boxShadow: "0 18px 40px rgba(15, 23, 42, 0.25)",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary, #0f172a)", lineHeight: 1.4 }}>
              {confirmState.message}
            </div>
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  confirmState.resolve(false);
                  setConfirmState(null);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  confirmState.resolve(true);
                  setConfirmState(null);
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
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
    </>
  );
}
