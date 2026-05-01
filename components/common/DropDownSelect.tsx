interface Option {
  value: string;
  label: string;
}

interface DropDownSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function DropDownSelect({
  options,
  value,
  onChange,
  placeholder = "Сонгох...",
  className,
}: DropDownSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`field-select ${className ?? ""}`}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
