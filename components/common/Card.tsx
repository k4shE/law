import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn("surface-card", className)}
      style={{
        padding: 16,
        cursor: onClick ? "pointer" : "default",
        transition: "box-shadow 120ms, border-color 120ms",
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 14px rgba(37, 99, 235, 0.15)";
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-card)";
        }
      }}
    >
      {children}
    </div>
  );
}
