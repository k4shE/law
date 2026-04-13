import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchInput({ value, onChange, placeholder = "Хайх..." }: SearchInputProps) {
  return (
    <div style={{ position: "relative" }}>
      <Search
        size={15}
        style={{
          position: "absolute",
          left: 10,
          top: "50%",
          transform: "translateY(-50%)",
          color: "var(--color-text-muted)",
          pointerEvents: "none",
        }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          height: 34,
          paddingLeft: 32,
          paddingRight: 12,
          border: "1px solid var(--color-border)",
          borderRadius: 20,
          fontSize: 13,
          fontFamily: '"IBM Plex Sans", sans-serif',
          color: "var(--color-text-primary)",
          backgroundColor: "var(--color-surface)",
          outline: "none",
          width: 220,
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = "var(--color-primary)"; e.currentTarget.style.boxShadow = "0 0 0 2px var(--color-primary-light)"; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.boxShadow = "none"; }}
      />
    </div>
  );
}
