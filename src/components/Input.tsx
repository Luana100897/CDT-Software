type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
}

export default function SearchInput({ label, value, onChange, placeholder }: Props) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}


