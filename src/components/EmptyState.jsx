import React from "react";

export default function EmptyState({ title = "Nothing here", message = "", actionLabel, onAction }) {
  return (
    <div style={{
      padding: 20,
      textAlign: "center",
      background: "#fafafa",
      border: "1px dashed #ddd",
      borderRadius: 12,
    }}>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {message && <p style={{ margin: "8px 0 14px", opacity: 0.9 }}>{message}</p>}
      {onAction && (
        <button onClick={onAction} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", cursor: "pointer", fontWeight: 700 }}>
          {actionLabel || "Do action"}
        </button>
      )}
    </div>
  );
}
