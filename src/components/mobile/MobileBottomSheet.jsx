import React, { useEffect } from "react";
import { X } from "lucide-react";

export default function MobileBottomSheet({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="mobile-sheet-backdrop no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title || "Sheet"}
    >
      <div className="mobile-sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="mobile-sheet-handle" />
        <div className="mobile-sheet-header">
          <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700 }}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-outline btn-sm"
            style={{ minHeight: "36px", minWidth: "36px", padding: "4px" }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mobile-sheet-body">{children}</div>
      </div>
    </div>
  );
}
