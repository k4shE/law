import ModalShell from "./ModalShell";
import FormActionBar from "./FormActionBar";

interface FormModalProps {
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

export default function FormModal({
  title,
  onClose,
  onSubmit,
  isSubmitting,
  children,
  size = "md",
}: FormModalProps) {
  return (
    <ModalShell title={title} onClose={onClose} size={size}>
      <div className="space-y-4">{children}</div>
      <FormActionBar onCancel={onClose} onSubmit={onSubmit} isSubmitting={isSubmitting} />
    </ModalShell>
  );
}
