import Head from "next/head";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { withAuth } from "@/lib/with-auth";
import { useFilterStore } from "@/lib/filter-store";
import { getDashboardStats } from "@/lib/services/dashboard.service";
import { useCountUp } from "@/lib/useCountUp";
import { formatMoney } from "@/lib/utils";
import { inspectionTypeLabel } from "@/lib/status";
import type { InspectionType } from "@/lib/status";
import type { MonthlyPoint, TypeBreakdown, OrgBreakdown } from "@/lib/services/dashboard.service";

function Sparkline({ data, color = "#1B3A6B" }: { data: number[]; color?: string }) {
  const W = 200, H = 56;
  if (data.length < 2) return null;
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - (v / max) * (H - 4) - 2,
  }));
  const line  = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area  = `0,${H} ${line} ${W},${H}`;
  const gId   = `sg-${color.replace("#", "")}`;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0"    />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gId})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r={3.5} fill={color} />
    </svg>
  );
}

function DonutChart({ segments, total }: { segments: TypeBreakdown[]; total: number }) {
  const r    = 38;
  const circ = 2 * Math.PI * r;
  const cx   = 56, cy = 56, sz = 112;
  let accum  = 0;

  return (
    <div style={{ position: "relative", width: sz, height: sz, flexShrink: 0 }}>
      <svg width={sz} height={sz} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={cx} cy={cy} r={r} fill="none" style={{ stroke: "var(--border)" }} strokeWidth={14} />
        {segments.map((seg) => {
          const len = total > 0 ? (seg.count / total) * circ : 0;
          const off = accum;
          accum += len;
          if (len === 0) return null;
          return (
            <circle
              key={seg.type}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={14}
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-off}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text1)", lineHeight: 1.2 }}>
          {total}
        </div>
        <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text3)", marginTop: 2, lineHeight: 1.4 }}>
          нийт
        </div>
      </div>
    </div>
  );
}

function MonthlyChart({ data }: { data: MonthlyPoint[] }) {
  const W = 1200, H = 300;
  const PAD = { t: 18, r: 28, b: 46, l: 28 };
  const cW  = W - PAD.l - PAD.r;
  const cH  = H - PAD.t - PAD.b;
  const n   = data.length;
  if (n < 2) return (
    <div style={{ height: H, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)", fontSize: 13 }}>
      Мэдээлэл хүрэлцэхгүй байна
    </div>
  );

  const maxVal = Math.max(...data.map((d) => Math.max(d.inspections, d.violations)), 1);
  const xOf   = (i: number) => PAD.l + (i / (n - 1)) * cW;
  const yOf   = (v: number) => PAD.t + cH - (v / maxVal) * cH;

  const insLine = data.map((d, i) => `${xOf(i)},${yOf(d.inspections)}`).join(" ");
  const vioLine = data.map((d, i) => `${xOf(i)},${yOf(d.violations)}`).join(" ");
  const vioArea = `${xOf(0)},${PAD.t + cH} ${vioLine} ${xOf(n - 1)},${PAD.t + cH}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={H}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="vio-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ef4444" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0"    />
        </linearGradient>
      </defs>

      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const yy = PAD.t + cH * (1 - t);
        return (
          <line key={t} x1={PAD.l} x2={W - PAD.r} y1={yy} y2={yy}
            style={{ stroke: "var(--border)" }} strokeWidth={0.8} />
        );
      })}

      <polygon points={vioArea} fill="url(#vio-fill)" />

      <polyline
        points={insLine}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={3}
        strokeDasharray="10 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <polyline
        points={vioLine}
        fill="none"
        stroke="#ef4444"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {data.map((d, i) => (
        <g key={i}>
          {d.inspections > 0 && (
            <circle
              cx={xOf(i)} cy={yOf(d.inspections)} r={6}
              style={{ fill: "var(--card)" }}
              stroke="#3b82f6"
              strokeWidth={2.5}
            />
          )}
          {d.violations > 0 && (
            <circle
              cx={xOf(i)} cy={yOf(d.violations)} r={9}
              fill="#ef4444"
              style={{ stroke: "var(--card)" }}
              strokeWidth={2}
            />
          )}
        </g>
      ))}

      {data.map((_d, i) => (
        <text
          key={i}
          x={xOf(i)}
          y={H - 14}
          textAnchor="middle"
          fontSize={18}
          fontWeight={500}
          fontFamily='"DM Sans", sans-serif'
          style={{ fill: "var(--text3)" }}
        >
          {`${i + 1} сар`}
        </text>
      ))}
    </svg>
  );
}

function OrgBarRow({ item, max }: { item: OrgBreakdown; max: number }) {
  const pct = max > 0 ? (item.inspections / max) * 100 : 0;
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text2)", lineHeight: 1.4 }}>
          {item.code}
        </span>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4 }}>
          {item.inspections}
        </span>
      </div>
      <div style={{ height: 5, backgroundColor: "var(--border)", borderRadius: 3 }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            backgroundColor: "var(--primary)",
            borderRadius: 3,
            transition: "width 0.9s ease-out",
          }}
        />
      </div>
    </div>
  );
}

function StatCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        boxShadow: "var(--shadow-card)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function CardHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ padding: "16px 20px 0", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
      <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {title}
      </span>
      {sub && (
        <span style={{ fontSize: 11.5, color: "var(--text3)", lineHeight: 1.4 }}>
          {sub}
        </span>
      )}
    </div>
  );
}

const TYPE_DOT: Record<InspectionType, string> = {
  planned:     "var(--badge-blue-dot)",
  preventive:  "var(--badge-orange-dot)",
  performance: "var(--badge-purple-dot)",
  unplanned:   "var(--badge-green-dot)",
};

function TypeBadge({ type }: { type: InspectionType }) {
  const dot = TYPE_DOT[type] ?? "var(--text3)";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: dot, flexShrink: 0 }} />
      <span style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.4 }}>
        {inspectionTypeLabel(type)}
      </span>
    </span>
  );
}

function ViolBadge({ count }: { count: number }) {
  if (count === 0)
    return <span style={{ color: "var(--text3)", fontSize: 12 }}>—</span>;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 99,
        background: "var(--color-danger-light)",
        color: "var(--color-danger)",
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.4,
      }}
    >
      {count} зөрчил
    </span>
  );
}

const STAT_LABEL: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  color: "var(--text3)",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  lineHeight: 1.4,
  marginBottom: 8,
};

const STAT_VALUE: React.CSSProperties = {
  fontSize: 32,
  fontWeight: 700,
  color: "var(--text1)",
  lineHeight: 1.1,
  letterSpacing: "-0.02em",
};

const STAT_FOOT: React.CSSProperties = {
  marginTop: 4,
  fontSize: 12,
  color: "var(--text3)",
  lineHeight: 1.4,
};

function DashboardPage() {
  const { year, orgId } = useFilterStore();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["dashboard", year, orgId],
    queryFn: () => getDashboardStats(year, orgId || undefined),
  });

  const animAmount = useCountUp(stats?.totalAmount ?? 0);
  const animViol   = useCountUp(stats?.totalViolations ?? 0);
  const animPct    = useCountUp(stats?.completionPct ?? 0);
  const animPlans  = useCountUp(stats?.totalPlans ?? 0);

  const sparkData = (stats?.monthlyTrend ?? []).map((m) => m.amount);
  const typeTotal = (stats?.typeBreakdown ?? []).reduce((s, t) => s + t.count, 0);
  const maxOrg    = Math.max(...(stats?.orgBreakdown ?? []).map((o) => o.inspections), 1);

  // Header styling now lives in .striped-table thead th (globals.css)

  return (
    <>
      <Head>
        <title>Дашбоард — ХЗДХЯ Хяналт шалгалт</title>
      </Head>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <StatCard style={{ padding: "18px 20px" }}>
          <div style={STAT_LABEL}>Нийт төлөвлөгөө</div>
          <div style={STAT_VALUE}>{isLoading ? "—" : animPlans}</div>
          <div style={STAT_FOOT}>{year} он</div>
        </StatCard>

        <StatCard style={{ padding: "18px 20px" }}>
          <div style={STAT_LABEL}>Биелэлт</div>
          <div style={{ ...STAT_VALUE, fontSize: 36 }}>{isLoading ? "—" : `${animPct}%`}</div>
          <div style={{ marginTop: 10, height: 5, backgroundColor: "var(--border)", borderRadius: 3 }}>
            <div
              style={{
                height: "100%",
                width: `${stats?.completionPct ?? 0}%`,
                backgroundColor: "var(--primary)",
                borderRadius: 3,
                transition: "width 1.2s ease-out",
              }}
            />
          </div>
          <div style={STAT_FOOT}>Гүйцэтгэлийн хувь</div>
        </StatCard>

        <StatCard style={{ padding: "18px 20px" }}>
          <div style={STAT_LABEL}>Нийт зөрчил</div>
          <div style={{ ...STAT_VALUE, color: "var(--color-danger)" }}>
            {isLoading ? "—" : animViol}
          </div>
          <div style={STAT_FOOT}>Тоо хамрагдсан зөрчил</div>
        </StatCard>

        <StatCard style={{ padding: "18px 20px" }}>
          <div style={STAT_LABEL}>Зөрчлийн дүн</div>
          <div style={{ ...STAT_VALUE, fontSize: 22, color: "var(--color-accent)", wordBreak: "break-all" }}>
            {isLoading ? "—" : formatMoney(animAmount)}
          </div>
          <div style={STAT_FOOT}>Нийт мөнгөн дүн</div>
        </StatCard>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.2fr 1.2fr",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <StatCard>
          <div style={{ padding: "20px 24px 0" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={STAT_LABEL}>Нийт зөрчлийн дүн</div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: "var(--text1)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {isLoading ? "—" : formatMoney(animAmount)}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 10, alignItems: "center" }}>
                  <span
                    style={{
                      backgroundColor: "var(--color-danger-light)",
                      color: "var(--color-danger)",
                      borderRadius: 20,
                      padding: "3px 10px",
                      fontSize: 12,
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    {animViol} зөрчил · {year} оны
                  </span>
                </div>
              </div>
              <div style={{ marginTop: 4 }}>
                <Sparkline data={sparkData.length >= 2 ? sparkData : [0, 1, 2, 3, 4, 5]} color="#3b82f6" />
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid var(--border)",
              marginTop: 20,
            }}
          >
            {[
              { label: "Шалгалтын тоо", value: String(animPlans) },
              { label: "Биелэлт",       value: `${animPct}%` },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "14px 20px",
                  borderRight: i === 0 ? "1px solid var(--border)" : "none",
                }}
              >
                <div style={{ fontSize: 11.5, color: "var(--text3)", lineHeight: 1.4 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text1)", marginTop: 2, lineHeight: 1.2 }}>
                  {isLoading ? "—" : item.value}
                </div>
              </div>
            ))}
          </div>
        </StatCard>

        <StatCard>
          <CardHeader title="Шалгалтын төрөл" sub={`${year} он`} />
          <div style={{ padding: "16px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
              {isLoading ? (
                <div style={{ width: 112, height: 112, borderRadius: "50%", border: "14px solid var(--border)" }} />
              ) : (
                <DonutChart segments={stats?.typeBreakdown ?? []} total={typeTotal} />
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                {(stats?.typeBreakdown ?? []).map((seg) => (
                  <div key={seg.type} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: seg.color, flexShrink: 0 }} />
                      <span
                        style={{
                          fontSize: 12,
                          color: "var(--text2)",
                          lineHeight: 1.4,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {seg.label}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4 }}>
                      {typeTotal > 0 ? Math.round((seg.count / typeTotal) * 100) : 0}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </StatCard>

        <StatCard>
          <CardHeader title="Байгууллагаар" sub={`${year} он`} />
          <div style={{ padding: "16px 20px" }}>
            {isLoading ? (
              <div style={{ color: "var(--text3)", fontSize: 13 }}>Ачааллаж байна...</div>
            ) : (stats?.orgBreakdown ?? []).length === 0 ? (
              <div style={{ color: "var(--text3)", fontSize: 13, padding: "16px 0" }}>
                Мэдээлэл байхгүй
              </div>
            ) : (
              (stats!.orgBreakdown).map((item) => (
                <OrgBarRow key={item.code} item={item} max={maxOrg} />
              ))
            )}
            {(stats?.orgBreakdown ?? []).length > 0 && (
              <div
                style={{
                  marginTop: 12,
                  paddingTop: 10,
                  borderTop: "1px solid var(--border)",
                  fontSize: 11.5,
                  color: "var(--text3)",
                  lineHeight: 1.4,
                }}
              >
                {(stats?.orgBreakdown ?? []).reduce((s, o) => s + o.inspections, 0)} нийт шалгалт
              </div>
            )}
          </div>
        </StatCard>
      </div>

      <StatCard style={{ marginBottom: 20 }}>
        <div style={{ padding: "16px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4 }}>
              Сар бүрээр — {year}
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2, lineHeight: 1.4 }}>
              Хяналт шалгалт ба зөрчил
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="22" height="10">
                <line x1="0" y1="5" x2="22" y2="5" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6 3" />
              </svg>
              <span style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.4 }}>Шалгалт</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="22" height="10">
                <line x1="0" y1="5" x2="22" y2="5" stroke="#ef4444" strokeWidth="2.5" />
              </svg>
              <span style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.4 }}>Зөрчил</span>
            </div>
          </div>
        </div>
        <div style={{ padding: "16px 20px 8px" }}>
          {isLoading ? (
            <div style={{ height: 290, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)", fontSize: 13 }}>
              Ачааллаж байна...
            </div>
          ) : (
            <MonthlyChart data={stats?.monthlyTrend ?? []} />
          )}
        </div>
      </StatCard>

      <StatCard>
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4 }}>
            Хяналт шалгалтын тойм
          </div>
          <span style={{ fontSize: 11.5, color: "var(--text3)", lineHeight: 1.4 }}>
            Сүүлийн 6
          </span>
        </div>

        {isLoading ? (
          <div style={{ padding: 32, textAlign: "center", color: "var(--text3)", fontSize: 13 }}>
            Ачааллаж байна...
          </div>
        ) : (stats?.recentInspections ?? []).length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 13 }}>
            {year} онд хяналт шалгалт байхгүй байна
          </div>
        ) : (
          <table className="striped-table">
            <thead>
              <tr>
                <th>Байгууллага</th>
                <th>Төрөл</th>
                <th>Сэдэв</th>
                <th>Эхэлсэн</th>
                <th>Дуусах</th>
                <th>Ахлагч</th>
                <th style={{ textAlign: "right" }}>Зөрчил</th>
              </tr>
            </thead>
            <tbody>
              {stats!.recentInspections.map((ins) => (
                <tr key={ins.id}>
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "var(--text1)",
                      maxWidth: 180,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ins.inspectedOrg}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <TypeBadge type={ins.type} />
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "var(--text2)",
                      maxWidth: 220,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ins.subject}
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--text2)", whiteSpace: "nowrap" }}>
                    {format(new Date(ins.startDate), "yyyy.MM.dd")}
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--text2)", whiteSpace: "nowrap" }}>
                    {format(new Date(ins.endDate), "yyyy.MM.dd")}
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                    {ins.teamLeader}
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right" }}>
                    <ViolBadge count={ins.violationCount} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </StatCard>
    </>
  );
}

export default withAuth(DashboardPage);
