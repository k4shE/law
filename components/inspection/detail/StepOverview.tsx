import { format } from "date-fns";
import { inspectionTypeLabel, type InspectionType } from "@/lib/status";
import type { Inspection } from "@/components/inspection/InspectionList";

interface StepOverviewProps {
  inspection: Inspection;
}

const TYPE_BADGE: Record<InspectionType, { bg: string; fg: string }> = {
  planned:     { bg: "var(--color-primary-light)", fg: "var(--badge-blue-fg)" },
  preventive:  { bg: "var(--color-warning-light)", fg: "var(--badge-orange-fg)" },
  performance: { bg: "var(--color-success-light)", fg: "var(--badge-green-fg)" },
  unplanned:   { bg: "var(--color-primary-light)", fg: "var(--badge-purple-fg)" },
};

const dtStyle: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 500,
  color: "var(--text3)",
  lineHeight: 1.4,
};
const ddStyle: React.CSSProperties = {
  marginTop: 4,
  fontSize: 13.5,
  fontWeight: 500,
  color: "var(--text1)",
  lineHeight: 1.5,
};

export default function StepOverview({ inspection }: StepOverviewProps) {
  const badge = TYPE_BADGE[inspection.type] ?? TYPE_BADGE.planned;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 32, rowGap: 16 }}>
      <div>
        <dt style={dtStyle}>Шалгагдагч байгууллага</dt>
        <dd style={{ ...ddStyle, fontWeight: 600 }}>{inspection.inspectedOrg}</dd>
      </div>
      <div>
        <dt style={dtStyle}>Шалгалтын төрөл</dt>
        <dd style={{ marginTop: 4 }}>
          <span
            style={{
              display: "inline-block",
              padding: "3px 10px",
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 600,
              background: badge.bg,
              color: badge.fg,
            }}
          >
            {inspectionTypeLabel(inspection.type)}
          </span>
        </dd>
      </div>
      <div>
        <dt style={dtStyle}>Шалгалтын сэдэв</dt>
        <dd style={ddStyle}>{inspection.subject}</dd>
      </div>
      <div>
        <dt style={dtStyle}>Хугацаа</dt>
        <dd style={ddStyle}>
          {format(new Date(inspection.startDate), "yyyy.MM.dd")} – {format(new Date(inspection.endDate), "yyyy.MM.dd")}
        </dd>
      </div>
      <div>
        <dt style={dtStyle}>Ажлын хэсгийн ахлагч</dt>
        <dd style={ddStyle}>{inspection.teamLeader}</dd>
      </div>
      <div>
        <dt style={dtStyle}>Нарийн бичгийн дарга</dt>
        <dd style={ddStyle}>{inspection.secretary}</dd>
      </div>
      <div style={{ gridColumn: "span 2" }}>
        <dt style={dtStyle}>Гишүүд</dt>
        <dd style={ddStyle}>{inspection.members.join(", ")}</dd>
      </div>
      <div style={{ gridColumn: "span 2" }}>
        <dt style={dtStyle}>Шийдвэрлэлт</dt>
        <dd style={ddStyle}>{inspection.resolution}</dd>
      </div>
    </div>
  );
}
