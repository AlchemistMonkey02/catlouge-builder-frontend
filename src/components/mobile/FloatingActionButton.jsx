import React from "react";
import { Plus } from "lucide-react";

export default function FloatingActionButton({ onClick, label = "Add", icon: Icon = Plus }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mobile-fab no-print"
      aria-label={label}
      title={label}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );
}
