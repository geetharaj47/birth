import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import ProfileList from "./components/ProfileList";
import AddProfileForm from "./components/AddProfileForm";
import { initialProfiles, getAllRoles } from "./data/profiles";

function uid() {
  return "p-" + Math.random().toString(36).slice(2, 9);
}

export default function App() {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [roleFilter, setRoleFilter] = useState("");
  const [cardVariant, setCardVariant] = useState("functional");

  const roles = useMemo(() => getAllRoles(profiles), [profiles]);

  const filtered = useMemo(() => {
    if (!roleFilter) return profiles;
    return profiles.filter((p) => p.role === roleFilter);
  }, [profiles, roleFilter]);

  const handleAdd = (partial) => {
    const newProfile = {
      id: uid(),
      name: partial.name,
      age: partial.age,
      role: partial.role,
      location: partial.location || "",
      image: partial.image || "",
      bio: partial.bio || "",
      skills: partial.skills || [],
    };
    setProfiles((prev) => [newProfile, ...prev]);
  };

  const handleRemove = (id) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  const clearAll = () => setProfiles([]);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: 16 }}>
      <Header
        title="React Profile Directory"
        roles={roles}
        activeRole={roleFilter}
        onRoleChange={setRoleFilter}
        cardVariant={cardVariant}
        onVariantChange={setCardVariant}
        totalCount={profiles.length}
        visibleCount={filtered.length}
      />

      <div style={{ display: "grid", gap: 12 }}>
        <AddProfileForm onAdd={handleAdd} roles={roles} />

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setRoleFilter("")} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #ddd", cursor: "pointer", fontWeight: 700 }}>Clear filter</button>
          <button onClick={clearAll} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #fecaca", background: "#fee2e2", color: "#991b1b", cursor: "pointer", fontWeight: 700 }}>Remove all</button>
        </div>

        <ProfileList profiles={filtered} onRemove={handleRemove} cardVariant={cardVariant} />
      </div>
    </div>
  );
}
