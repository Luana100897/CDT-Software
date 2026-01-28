import { useState } from "react";
import type { User } from "../types/users";

type Props = {
  user: User;
  onSelect?: (user: User) => void; // ✅ recebe função do modal
};

export default function UserCard({ user, onSelect }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderRadius: 12,
        border: "1px solid #e5e5e5",
        background: "white",
        overflow: "hidden",
      }}
    >
      {/* topo do card */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 14,
        }}
      >
        <div>
          {/* ✅ Nome clicável + sublinhado no hover */}
          <button
            type="button"
            onClick={() => onSelect?.(user)}
            style={{
              border: "none",
              background: "transparent",
              padding: 0,
              margin: 0,
              cursor: "pointer",
              fontWeight: 700,
              textAlign: "left",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
          >
            {user.name}
          </button>

          <div style={{ opacity: 0.8 }}>{user.email}</div>
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            border: "1px solid #cfcfcf",
            background: "white",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: 1,
            fontSize: 16,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
          aria-label={open ? "Recolher" : "Expandir"}
        >
          ⌄
        </button>
      </div>

      {open && (
        <div
          style={{
            borderTop: "1px solid #eee",
            padding: "12px 14px",
            fontSize: 14,
            color: "#444",
            display: "grid",
            gap: 8,
            textAlign: "left",
          }}
        >
          <div>
            <strong>Cidade:</strong> {user.address?.city || "Não informado"}
          </div>
          <div>
            <strong>Empresa:</strong> {user.company?.name || "Não informado"}
          </div>
          <div>
            <strong>Telefone:</strong> {user.phone || "Não informado"}
          </div>
        </div>
      )}
    </div>
  );
}
