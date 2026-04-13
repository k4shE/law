export type InspectionStatus = "planned" | "in_progress" | "completed" | "cancelled";
export type ViolationStatus = "open" | "resolved" | "disputed";

const INSPECTION_STATUS_LABELS: Record<InspectionStatus, string> = {
  planned: "Төлөвлөгдсөн",
  in_progress: "Явагдаж байгаа",
  completed: "Дууссан",
  cancelled: "Цуцлагдсан",
};

const VIOLATION_STATUS_LABELS: Record<ViolationStatus, string> = {
  open: "Нээлттэй",
  resolved: "Шийдвэрлэгдсэн",
  disputed: "Маргаантай",
};

export function inspectionStatusLabel(status: InspectionStatus): string {
  return INSPECTION_STATUS_LABELS[status] ?? status;
}

export function violationStatusLabel(status: ViolationStatus): string {
  return VIOLATION_STATUS_LABELS[status] ?? status;
}

export type InspectionType =
  | "planned"
  | "unplanned"
  | "preventive"
  | "performance";

const INSPECTION_TYPE_LABELS: Record<InspectionType, string> = {
  planned: "Төлөвлөгөөт",
  unplanned: "Төлөвлөгөөт бус",
  preventive: "Урьдчилан сэргийлэх",
  performance: "Гүйцэтгэлийн",
};

export function inspectionTypeLabel(type: InspectionType): string {
  return INSPECTION_TYPE_LABELS[type] ?? type;
}
