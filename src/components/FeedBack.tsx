type Props =
  | { type: "loading" }
  | { type: "empty"; message: string }
  | { type: "error"; message: string; actionLabel?: string; onAction?: () => void };

export default function FeedbackState(props: Props) {
  if (props.type === "loading") {
    return <p style={{ padding: 12 }}>Carregando...</p>;
  }

  return (
    <div style={{ padding: 12, border: "1px solid #eee", borderRadius: 12, background: "#fff" }}>
      <p style={{ margin: 0 }}>{props.message}</p>

      {"onAction" in props && props.onAction && (
        <button
          onClick={props.onAction}
          style={{ marginTop: 10, padding: "10px 12px", cursor: "pointer" }}
        >
          {props.actionLabel ?? "Tentar novamente"}
        </button>
      )}
    </div>
  );
}
