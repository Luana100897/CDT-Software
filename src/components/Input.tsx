type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchInput({ value, onChange, placeholder }: Props) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder ?? "Buscar..."}
      style={{
        width: "100%",
        padding: "14px 16px",
        borderRadius: 12,
        border: "2px solid #111",
        outline: "none",
        fontSize: 14,
        marginBottom: 16,
      }}
    />
  );
}
