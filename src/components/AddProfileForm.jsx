import React, { useState } from "react";

export default function AddProfileForm({ onAdd, roles = [] }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    role: "",
    location: "",
    image: "",
    bio: "",
    skills: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedRole = form.role.trim();
    if (!trimmedName || !trimmedRole) return;

    const skillsArray = form.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const ageNum = form.age !== "" ? Number(form.age) : undefined;

    onAdd &&
      onAdd({
        name: trimmedName,
        age: Number.isFinite(ageNum) ? ageNum : undefined,
        role: trimmedRole,
        location: form.location.trim(),
        image: form.image.trim(),
        bio: form.bio.trim(),
        skills: skillsArray,
      });

    setForm({ name: "", age: "", role: "", location: "", image: "", bio: "", skills: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "12px 0", borderTop: "1px solid #eee" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 8 }}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name *" required />
        <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Age" min={0} />
        <input name="role" value={form.role} onChange={handleChange} placeholder="Role *" list="role-options" required />
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
      </div>
      <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Short bio" rows={2} style={{ width: "100%", marginTop: 8 }} />
      <input name="skills" value={form.skills} onChange={handleChange} placeholder="Skills (comma separated)" style={{ width: "100%", marginTop: 8 }} />
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
        <button type="submit" style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", cursor: "pointer", fontWeight: 700 }}>Add profile</button>
        <small style={{ opacity: 0.8 }}>Fields marked * are required</small>
      </div>
      <datalist id="role-options">
        {roles.map((r) => (
          <option key={r} value={r} />
        ))}
      </datalist>
    </form>
  );
}
