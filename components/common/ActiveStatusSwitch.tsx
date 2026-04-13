import { cn } from "@/lib/utils";

interface ActiveStatusSwitchProps {
  active: boolean;
  onChange: (active: boolean) => void;
  disabled?: boolean;
}

export default function ActiveStatusSwitch({ active, onChange, disabled }: ActiveStatusSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      disabled={disabled}
      onClick={() => onChange(!active)}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
        active ? "bg-blue-600" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 rounded-full bg-white shadow transition-transform",
          active ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}
