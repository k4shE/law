import { MOCK_INSPECTION_PLANS } from "@/lib/mock/inspection-plans";
import { MOCK_VIOLATIONS } from "@/lib/mock/violations";
import { MOCK_INSPECTIONS } from "@/lib/mock/inspections";
import { MOCK_ORGANIZATIONS } from "@/lib/mock/organizations";

export interface MonthlyPoint {
  month: string;       // "1-р", "2-р", …
  inspections: number;
  violations: number;
  amount: number;
}

export interface TypeBreakdown {
  type: string;
  label: string;
  count: number;
  color: string;
}

export interface OrgBreakdown {
  code: string;
  name: string;
  inspections: number;
  violations: number;
}

export interface DashboardStats {
  totalPlans: number;
  completionPct: number;
  totalViolations: number;
  totalAmount: number;
  inspectionsByType: Record<string, number>;
  recentInspections: typeof MOCK_INSPECTIONS;
  monthlyTrend: MonthlyPoint[];
  typeBreakdown: TypeBreakdown[];
  orgBreakdown: OrgBreakdown[];
}

const MONTH_LABELS = ["1-р","2-р","3-р","4-р","5-р","6-р","7-р","8-р","9-р","10-р","11-р","12-р"];

const TYPE_META: Record<string, { label: string; color: string }> = {
  planned:     { label: "Төлөвлөгөөт",         color: "#1B3A6B" },
  preventive:  { label: "Урьдчилан сэргийлэх", color: "#1A7A4A" },
  performance: { label: "Гүйцэтгэлийн",         color: "#C8952A" },
  unplanned:   { label: "Төлөвлөгөөт бус",      color: "#C0392B" },
};

export async function getDashboardStats(year: number, orgId?: string): Promise<DashboardStats> {
  let plans      = MOCK_INSPECTION_PLANS.filter((p) => p.year === year);
  let violations = MOCK_VIOLATIONS.filter((v) => v.year === year);
  let inspections = MOCK_INSPECTIONS.filter((i) => i.year === year);

  if (orgId) {
    plans       = plans.filter((p) => p.orgId === orgId);
    violations  = violations.filter((v) => v.orgId === orgId);
    inspections = inspections.filter((i) => i.orgId === orgId);
  }

  /* ── Scalar stats ─────────────────────────────────────── */
  const totalPlans = plans.length;
  const completionPct =
    totalPlans > 0
      ? Math.round(plans.reduce((s, p) => s + p.completionPct, 0) / totalPlans)
      : 0;
  const totalViolations = violations.length;
  const totalAmount     = violations.reduce((s, v) => s + v.amount, 0);

  const inspectionsByType = inspections.reduce<Record<string, number>>((acc, i) => {
    acc[i.type] = (acc[i.type] ?? 0) + 1;
    return acc;
  }, {});

  /* ── Type breakdown ───────────────────────────────────── */
  const typeBreakdown: TypeBreakdown[] = Object.entries(TYPE_META).map(([type, meta]) => ({
    type,
    label: meta.label,
    color: meta.color,
    count: inspectionsByType[type] ?? 0,
  }));

  /* ── Monthly trend ────────────────────────────────────── */
  const monthlyCounts = Array(12).fill(0);
  const monthlyVioCount = Array(12).fill(0);
  const monthlyAmounts  = Array(12).fill(0);

  inspections.forEach((ins) => {
    const m = parseInt(ins.startDate.split("-")[1]) - 1;
    if (m >= 0 && m < 12) {
      monthlyCounts[m]++;
      monthlyVioCount[m] += ins.violationCount;
      monthlyAmounts[m]  += ins.violationAmount;
    }
  });

  const monthlyTrend: MonthlyPoint[] = MONTH_LABELS.map((label, i) => ({
    month:       label,
    inspections: monthlyCounts[i],
    violations:  monthlyVioCount[i],
    amount:      monthlyAmounts[i],
  }));

  /* ── Org breakdown (top 6) ────────────────────────────── */
  const orgMap: Record<string, OrgBreakdown> = {};
  inspections.forEach((ins) => {
    if (!orgMap[ins.orgId]) {
      const org = MOCK_ORGANIZATIONS.find((o) => o.id === ins.orgId);
      orgMap[ins.orgId] = {
        code: org?.code ?? ins.orgId,
        name: org?.name ?? ins.inspectedOrg,
        inspections: 0,
        violations: 0,
      };
    }
    orgMap[ins.orgId].inspections++;
    orgMap[ins.orgId].violations += ins.violationCount;
  });

  const orgBreakdown = Object.values(orgMap)
    .sort((a, b) => b.inspections - a.inspections)
    .slice(0, 6);

  /* ── Recent inspections ───────────────────────────────── */
  const recentInspections = [...inspections]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .slice(0, 6);

  return {
    totalPlans, completionPct, totalViolations, totalAmount,
    inspectionsByType, recentInspections,
    monthlyTrend, typeBreakdown, orgBreakdown,
  };
}
