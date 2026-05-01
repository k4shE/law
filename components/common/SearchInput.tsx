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
          color: "var(--text3)",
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
          border: "1px solid var(--border)",
          borderRadius: 7,
          fontSize: 13,
          color: "var(--text1)",
          backgroundColor: "var(--inputBg)",
          outline: "none",
          width: 220,
          transition: "border-color 120ms, box-shadow 120ms, background-color 120ms",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--primary)";
          e.currentTarget.style.backgroundColor = "var(--card)";
          e.currentTarget.style.boxShadow = "0 0 0 3px var(--color-primary-light)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.backgroundColor = "var(--inputBg)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
    </div>
  );
}
