import { useState } from 'react'
import type { User } from '../types/users'

type Props = {
  user: User
  onSelect: (user: User) => void
}

export default function UserCard({ user, onSelect }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="user-card">
      <header className="user-card-header">
        <button className="link-button" onClick={() => onSelect(user)} type="button">
          {user.name}
        </button>
        <button
          className="icon-button"
          onClick={() => setExpanded((previous) => !previous)}
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? 'Recolher detalhes' : 'Expandir detalhes'}
        >
          {expanded ? '-' : '+'}
        </button>
      </header>

      <p className="user-email">{user.email}</p>

      {expanded && (
        <div className="user-details">
          <p>
            <strong>Telefone:</strong> {user.phone}
          </p>
          <p>
            <strong>Cidade:</strong> {user.address.city}
          </p>
          <p>
            <strong>Empresa:</strong> {user.company.name}
          </p>
        </div>
      )}
    </article>
  )
}


