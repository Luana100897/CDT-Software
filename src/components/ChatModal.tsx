import type { User } from "../types/users";

type Props = {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onConfirm: (user: User) => void;
};

export default function ConfirmChatModal({ open, user, onClose, onConfirm }: Props) {
  if (!open || !user) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 520,
          background: "white",
          borderRadius: 14,
          padding: 18,
          border: "1px solid #eee",
        }}
      >
        <h2 style={{ margin: 0, marginBottom: 8, fontSize: 20 }}>
          Deseja conversar com esta pessoa?
        </h2>

        <div style={{ marginBottom: 14, lineHeight: 1.6 }}>
          <strong>{user.name}</strong>
          <div>{user.email}</div>
          {user.phone && <div>{user.phone}</div>}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button onClick={onClose} style={{ padding: "10px 12px" }}>
            Cancelar
          </button>

          <button
            onClick={() => onConfirm(user)}
            style={{
              padding: "10px 12px",
              border: "1px solid #000",
              background: "#000",
              color: "#fff",
            }}
          >
            Sim, conversar
          </button>
        </div>
      </div>
    </div>
  );
}
