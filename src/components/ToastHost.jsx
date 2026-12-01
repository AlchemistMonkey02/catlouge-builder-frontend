import React, { useEffect, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

let externalPushToast = null;

export function showToast(message, type = "info") {
  if (externalPushToast) {
    externalPushToast(String(message), type);
  }
}

function inferType(msg) {
  const lower = String(msg || "").toLowerCase();
  if (/(fail|error|invalid|unable|required|denied|missing|not found)/.test(lower)) {
    return "error";
  }
  if (/(success|saved|added|updated|deleted|copied|downloaded|exported|ready|complete)/.test(lower)) {
    return "success";
  }
  return "info";
}

export default function ToastHost() {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const resolvedType = type || inferType(message);
      setToasts((prev) => [...prev.slice(-3), { id, message: String(message), type: resolvedType }]);
      setTimeout(() => dismiss(id), 3600);
    },
    [dismiss]
  );

  useEffect(() => {
    externalPushToast = pushToast;
    const originalAlert = window.alert;
    window.alert = (msg) => pushToast(msg);
    return () => {
      externalPushToast = null;
      window.alert = originalAlert;
    };
  }, [pushToast]);

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print"
      style={{
        position: "fixed",
        top: "14px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        width: "min(92vw, 420px)",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => {
        const isErr = t.type === "error";
        const isOk = t.type === "success";
        const accent = isErr ? "#dc2626" : isOk ? "#16a34a" : "var(--primary)";
        const Icon = isErr ? AlertCircle : isOk ? CheckCircle2 : Info;

        return (
          <div
            key={t.id}
            role="status"
            style={{
              pointerEvents: "auto",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "11px 14px",
              borderRadius: "12px",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              border: `1px solid ${isErr ? "rgba(220,38,38,0.35)" : isOk ? "rgba(22,163,74,0.35)" : "var(--border-medium)"}`,
              boxShadow: "0 10px 28px rgba(0, 0, 0, 0.16)",
              fontSize: "0.86rem",
              fontWeight: 600,
              lineHeight: 1.35,
            }}
          >
            <Icon size={18} style={{ color: accent, flexShrink: 0 }} />
            <span style={{ flex: 1, wordBreak: "break-word" }}>{t.message}</span>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Close notification"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                padding: "2px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
