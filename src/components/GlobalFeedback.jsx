import React, { useEffect, useState, useCallback } from "react";
import { AlertTriangle, CheckCircle2, Info, X, Trash2 } from "lucide-react";

let toastListener = null;
let confirmListener = null;

export function showToast(message, type = "info") {
  if (toastListener) {
    toastListener({ id: Date.now() + Math.random(), message: String(message || ""), type });
  }
}

export function showConfirm({ title = "Confirm Action", message = "Are you sure?", confirmLabel = "Confirm", cancelLabel = "Cancel", danger = true } = {}) {
  return new Promise((resolve) => {
    if (confirmListener) {
      confirmListener({ title, message, confirmLabel, cancelLabel, danger, resolve });
    } else {
      resolve(false);
    }
  });
}

export default function GlobalFeedback() {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  const addToast = useCallback((toast) => {
    setToasts((prev) => [...prev.slice(-3), toast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 3800);
  }, []);

  useEffect(() => {
    toastListener = addToast;
    confirmListener = (payload) => setConfirmState(payload);

    // Route any legacy window.alert() calls to the sleek toast popup
    const origAlert = window.alert;
    window.alert = (msg) => {
      const text = String(msg || "");
      const lower = text.toLowerCase();
      const type =
        lower.includes("fail") || lower.includes("error") || lower.includes("denied") || lower.includes("required") || lower.includes("invalid") || lower.includes("zaroori")
          ? "error"
          : lower.includes("success") || lower.includes("added") || lower.includes("saved") || lower.includes("sent")
          ? "success"
          : "info";
      addToast({ id: Date.now() + Math.random(), message: text, type });
    };

    return () => {
      toastListener = null;
      confirmListener = null;
      window.alert = origAlert;
    };
  }, [addToast]);

  const handleConfirmClose = (accepted) => {
    if (confirmState?.resolve) {
      confirmState.resolve(accepted);
    }
    setConfirmState(null);
  };

  return (
    <>
      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div
          style={{
            position: "fixed",
            top: "18px",
            right: "18px",
            zIndex: 10050,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "380px",
            width: "calc(100vw - 36px)",
            pointerEvents: "none",
          }}
        >
          {toasts.map((t) => {
            const isErr = t.type === "error";
            const isSucc = t.type === "success";
            return (
              <div
                key={t.id}
                style={{
                  pointerEvents: "auto",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: isErr ? "#fef2f2" : isSucc ? "#ecfdf5" : "#f0fdf4",
                  border: `1px solid ${isErr ? "#fecaca" : isSucc ? "#6ee7b7" : "#bbf7d0"}`,
                  color: isErr ? "#991b1b" : "#064e3b",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.16)",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  lineHeight: 1.4,
                }}
              >
                {isErr ? (
                  <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: "1px", color: "#dc2626" }} />
                ) : isSucc ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: "1px", color: "#059669" }} />
                ) : (
                  <Info size={18} style={{ flexShrink: 0, marginTop: "1px", color: "#1b4332" }} />
                )}
                <span style={{ flex: 1 }}>{t.message}</span>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "inherit",
                    opacity: 0.65,
                    cursor: "pointer",
                    padding: "2px",
                    display: "flex",
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Consent Confirmation Modal */}
      {confirmState && (
        <div
          onClick={() => handleConfirmClose(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10060,
            background: "rgba(4, 15, 9, 0.72)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "400px",
              background: "#ffffff",
              borderRadius: "16px",
              padding: "1.5rem",
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              border: "1px solid #d1fae5",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "0.75rem" }}>
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  background: confirmState.danger ? "#fee2e2" : "#d1fae5",
                  color: confirmState.danger ? "#dc2626" : "#1b4332",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {confirmState.danger ? <Trash2 size={19} /> : <AlertTriangle size={19} />}
              </div>
              <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 800, color: "#0f172a" }}>
                {confirmState.title}
              </h3>
            </div>
            <p style={{ margin: "0 0 1.25rem 0", fontSize: "0.86rem", color: "#475569", lineHeight: 1.5 }}>
              {confirmState.message}
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button
                type="button"
                onClick={() => handleConfirmClose(false)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: "#334155",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                {confirmState.cancelLabel}
              </button>
              <button
                type="button"
                onClick={() => handleConfirmClose(true)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  background: confirmState.danger ? "#dc2626" : "#1b4332",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                {confirmState.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
