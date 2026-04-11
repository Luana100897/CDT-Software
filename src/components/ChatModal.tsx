import type { User } from '../types/users'

type Props = {
  open: boolean
  user: User | null
  onClose: () => void
  onConfirm: (user: User) => void
}

export default function ConfirmChatModal({ open, user, onClose, onConfirm }: Props) {
  if (!open || !user) return null

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="chat-modal-title" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <h2 id="chat-modal-title">Abrir conversa no WhatsApp</h2>
        <p>
          Voce deseja iniciar conversa com <strong>{user.name}</strong>?
        </p>
        <div className="modal-meta">
          <span>{user.email}</span>
          <span>{user.phone}</span>
          <span>{user.company.name}</span>
        </div>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose} type="button">
            Cancelar
          </button>
          <button className="btn btn-primary" onClick={() => onConfirm(user)} type="button">
            Conversar agora
          </button>
        </div>
      </div>
    </div>
  )
}


