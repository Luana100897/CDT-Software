import type { User } from "../types/users";
import UserCard from "./CardUser";

type Props = {
  users: User[];
  onSelect: (user: User) => void;
};

export default function UserList({ users, onSelect }: Props) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {users.map((u) => (
        <UserCard key={u.id} user={u} onSelect={onSelect} />
      ))}
    </div>
  );
}
