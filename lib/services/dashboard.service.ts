import apiClient from "@/lib/api-client";

export interface MonthlyPoint {
  month: string;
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
  recentInspections: Array<{
    id: string;
    subject: string;
    startDate: string;
    endDate: string;
    type: "planned" | "unplanned" | "preventive" | "performance";
    teamLeader: string;
    members: string[];
    violationCount: number;
    violationAmount: number;
    inspectedOrg: string;
    organization?: { id: string; name: string; code: string };
  }>;
  monthlyTrend: MonthlyPoint[];
  typeBreakdown: TypeBreakdown[];
  orgBreakdown: OrgBreakdown[];
}

export async function getDashboardStats(year: number, orgId?: string): Promise<DashboardStats> {
  const params: Record<string, string> = { year: String(year) };
  if (orgId) params.orgId = orgId;
  const { data } = await apiClient.get<DashboardStats>("/dashboard/stats", { params });
  return data;
}
