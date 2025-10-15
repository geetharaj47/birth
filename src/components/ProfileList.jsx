import React from "react";
import ProfileCard from "./ProfileCard";
import ProfileCardClass from "./ProfileCardClass";
import EmptyState from "./EmptyState";

export default function ProfileList({ profiles, onRemove, cardVariant = "functional" }) {
  if (!profiles?.length) {
    return (
      <EmptyState
        title="No profiles"
        message="Try adding a new profile to get started."
      />
    );
  }

  const Card = cardVariant === "class" ? ProfileCardClass : ProfileCard;

  return (
    <div style={{ display: "grid", gap: 10 }}>
      {profiles.map((p) => (
        <Card key={p.id} profile={p} onRemove={onRemove} />
      ))}
    </div>
  );
}
