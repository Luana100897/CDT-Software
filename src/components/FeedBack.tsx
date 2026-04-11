type LoadingState = { type: 'loading' }
type EmptyState = { type: 'empty'; message: string }
type ErrorState = {
  type: 'error'
  message: string
  actionLabel?: string
  onAction?: () => void
}

type Props = LoadingState | EmptyState | ErrorState

export default function FeedbackState(props: Props) {
  if (props.type === 'loading') {
    return <p className="feedback-card">Carregando dados...</p>
  }

  return (
    <div className="feedback-card" role={props.type === 'error' ? 'alert' : 'status'}>
      <p>{props.message}</p>
      {'onAction' in props && props.onAction && (
        <button className="btn btn-secondary" onClick={props.onAction} type="button">
          {props.actionLabel ?? 'Tentar novamente'}
        </button>
      )}
    </div>
  )
}


