import React from "react";

export default function Header({
  title = "React Profile Directory",
  roles = [],
  activeRole = "",
  onRoleChange,
  cardVariant = "functional",
  onVariantChange,
  totalCount = 0,
  visibleCount = 0,
}) {
  const handleVariant = (variant) => {
    if (variant !== cardVariant && typeof onVariantChange === "function") {
      onVariantChange(variant);
    }
  };

  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      flexWrap: "wrap",
      padding: "12px 0",
      borderBottom: "1px solid #eee",
    }}>
      <h1 style={{ margin: 0, fontSize: 24 }}>{title}</h1>

      <div style={{ marginLeft: "auto", display: "flex", gap: 12, alignItems: "center" }}>
        <label style={{ fontWeight: 600 }} htmlFor="roleFilter">Role</label>
        <select
          id="roleFilter"
          value={activeRole}
          onChange={(e) => onRoleChange && onRoleChange(e.target.value)}
        >
          <option value="">All roles</option>
          {roles.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <div role="group" aria-label="Card variant" style={{ display: "flex", gap: 6 }}>
          <button
            type="button"
            onClick={() => handleVariant("functional")}
            aria-pressed={cardVariant === "functional"}
            style={{
              padding: "6px 10px",
              borderRadius: 8,
              border: "1px solid #ddd",
              background: cardVariant === "functional" ? "#0ea5e9" : "#fff",
              color: cardVariant === "functional" ? "#fff" : "#111",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Functional Card
          </button>
          <button
            type="button"
            onClick={() => handleVariant("class")}
            aria-pressed={cardVariant === "class"}
            style={{
              padding: "6px 10px",
              borderRadius: 8,
              border: "1px solid #ddd",
              background: cardVariant === "class" ? "#0ea5e9" : "#fff",
              color: cardVariant === "class" ? "#fff" : "#111",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Class Card
          </button>
        </div>

        <span style={{ opacity: 0.8 }}>
          {visibleCount} / {totalCount}
        </span>
      </div>
    </header>
  );
}
