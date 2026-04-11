import type { User } from '../types/users'
import UserCard from './CardUser'

type Props = {
  users: User[]
  onSelect: (user: User) => void
}

export default function UserList({ users, onSelect }: Props) {
  return (
    <div className="user-list" aria-live="polite">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onSelect={onSelect} />
      ))}
    </div>
  )
}


