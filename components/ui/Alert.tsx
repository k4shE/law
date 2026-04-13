import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle, Info } from "lucide-react";

type AlertVariant = "info" | "success" | "error";

interface AlertProps {
  variant?: AlertVariant;
  message: string;
}

const CONFIGS: Record<AlertVariant, { icon: React.ReactNode; classes: string }> = {
  info: { icon: <Info className="w-4 h-4" />, classes: "bg-blue-50 text-blue-700 border-blue-200" },
  success: { icon: <CheckCircle className="w-4 h-4" />, classes: "bg-green-50 text-green-700 border-green-200" },
  error: { icon: <AlertCircle className="w-4 h-4" />, classes: "bg-red-50 text-red-700 border-red-200" },
};

export default function Alert({ variant = "info", message }: AlertProps) {
  const { icon, classes } = CONFIGS[variant];
  return (
    <div className={cn("flex items-center gap-2 border rounded-md px-4 py-3 text-sm", classes)}>
      {icon}
      <span>{message}</span>
    </div>
  );
}
