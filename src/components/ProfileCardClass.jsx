import React from "react";

export default class ProfileCardClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false };
  }

  toggle = () => {
    this.setState((s) => ({ expanded: !s.expanded }));
  };

  handleRemove = () => {
    const { profile, onRemove } = this.props;
    if (onRemove && profile?.id) onRemove(profile.id);
  };

  render() {
    const { profile } = this.props;
    const { expanded } = this.state;

    if (!profile) return null;

    const { id, name, age, role, location, image, bio, skills = [] } = profile;

    return (
      <article
        style={{
          display: "grid",
          gridTemplateColumns: "72px 1fr auto",
          gap: 12,
          alignItems: "center",
          padding: 12,
          border: "1px solid #eee",
          borderRadius: 12,
          background: "#fff",
        }}
      >
        <img
          src={image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`}
          alt={name}
          width={72}
          height={72}
          style={{ borderRadius: 12, objectFit: "cover" }}
        />

        <div>
          <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
            <strong style={{ fontSize: 16 }}>{name}</strong>
            <span style={{ opacity: 0.8 }}>{role}</span>
            {typeof age === "number" && <span style={{ opacity: 0.6 }}>• {age}</span>}
            {location && <span style={{ opacity: 0.6 }}>• {location}</span>}
          </div>
          {expanded && (
            <div style={{ marginTop: 8 }}>
              {bio && <p style={{ margin: 0, opacity: 0.9 }}>{bio}</p>}
              {!!skills.length && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                  {skills.map((s) => (
                    <span key={s} style={{
                      padding: "4px 8px",
                      borderRadius: 999,
                      border: "1px solid #e5e7eb",
                      background: "#f9fafb",
                      fontSize: 12,
                      fontWeight: 700,
                    }}>{s}</span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ display: "grid", gap: 8, justifyItems: "end" }}>
          <button
            onClick={this.toggle}
            style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer", fontWeight: 700 }}
          >
            {expanded ? "Hide" : "Details"}
          </button>
          <button
            onClick={this.handleRemove}
            style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #fecaca", background: "#fee2e2", color: "#991b1b", cursor: "pointer", fontWeight: 700 }}
          >
            Remove
          </button>
        </div>
      </article>
    );
  }
}
