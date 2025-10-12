
export type User = {
  id: string
  name: string
  age: number
  roles: string[]
  avatarSrc: string
  location?: {
    city: string
    country: string
  }
}

type UserCardProps = {
  name: string
  age: number
  avatarSrc: string
  roles: string[]
  location?: { city: string; country: string }
}

export function UserCard({ name, age, avatarSrc, roles, location }: UserCardProps) {
  return (
    <article
      style={{
        display: 'grid',
        gridTemplateColumns: '64px 1fr',
        gap: '12px',
        padding: '12px',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        alignItems: 'center',
        background: '#fff',
      }}
    >
      <img
        src={avatarSrc}
        alt={`${name} avatar`}
        width={64}
        height={64}
        style={{ borderRadius: 12 }}
      />
      <div>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h3 style={{ margin: 0 }}>{name}</h3>
          <small style={{ color: '#6b7280' }}>{age} yrs</small>
        </header>
        {location && (
          <div style={{ color: '#374151', marginTop: 4 }}>
            {location.city}, {location.country}
          </div>
        )}
        <ul style={{ display: 'flex', gap: 8, listStyle: 'none', padding: 0, marginTop: 8 }}>
          {roles.map((role) => (
            <li
              key={role}
              style={{
                background: '#f3f4f6',
                color: '#374151',
                padding: '2px 8px',
                borderRadius: 999,
                fontSize: 12,
              }}
            >
              {role}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function UserCardCompact(props: UserCardProps) {
  const { name, avatarSrc } = props
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <img src={avatarSrc} alt={`${name} avatar`} width={32} height={32} style={{ borderRadius: 8 }} />
      <span>{name}</span>
    </div>
  )
}
