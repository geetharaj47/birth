import './App.css'
import avatarAlice from './assets/avatar-alice.svg'
import avatarBob from './assets/avatar-bob.svg'
import avatarCara from './assets/avatar-cara.svg'
import type { User } from './components/UserCard'
import { UserCard, UserCardCompact } from './components/UserCard'

function App() {
  const users: User[] = [
    {
      id: 'u1',
      name: 'Alice Johnson',
      age: 28,
      roles: ['Admin', 'Editor'],
      avatarSrc: avatarAlice,
      location: { city: 'Austin', country: 'USA' },
    },
    {
      id: 'u2',
      name: 'Bob Smith',
      age: 34,
      roles: ['Viewer'],
      avatarSrc: avatarBob,
      location: { city: 'Toronto', country: 'Canada' },
    },
    {
      id: 'u3',
      name: 'Cara Lee',
      age: 25,
      roles: ['Editor', 'Reviewer', 'Contributor'],
      avatarSrc: avatarCara,
      location: { city: 'Singapore', country: 'Singapore' },
    },
  ]

  return (
    <>
      <h1>React Props Demo</h1>
      <p style={{ color: '#4b5563' }}>
        This page demonstrates JSX, functional components, reusable components, props, destructuring,
        importing images, array mapping, key props, and object prop spreading.
      </p>

      <section style={{ display: 'grid', gap: 12 }}>
        {users.map((user) => (
          <UserCard key={user.id} {...user} />
        ))}
      </section>

      <h2 style={{ marginTop: 24 }}>Compact variant</h2>
      <div style={{ display: 'flex', gap: 16 }}>
        {users.map(({ id, ...rest }) => (
          <UserCardCompact key={id} {...rest} />
        ))}
      </div>
    </>
  )
}

export default App
