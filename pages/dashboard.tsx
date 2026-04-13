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

/* ──────────────────────────────────────────────────────────
   SVG: sparkline / area chart for hero card
   ────────────────────────────────────────────────────────── */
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
      {/* End dot */}
      <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r={3.5} fill={color} />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────
   SVG: donut chart (inspection types)
   ────────────────────────────────────────────────────────── */
function DonutChart({ segments, total }: { segments: TypeBreakdown[]; total: number }) {
  const r    = 38;
  const circ = 2 * Math.PI * r;
  const cx   = 56, cy = 56, sz = 112;
  let accum  = 0;

  return (
    <div style={{ position: "relative", width: sz, height: sz, flexShrink: 0 }}>
      <svg width={sz} height={sz} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--color-border)" strokeWidth={14} />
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
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 22, color: "var(--color-text-primary)", lineHeight: 1 }}>
          {total}
        </div>
        <div style={{ fontSize: 10, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
          нийт
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   SVG: monthly area chart (2 lines)
   ────────────────────────────────────────────────────────── */
function MonthlyChart({ data }: { data: MonthlyPoint[] }) {
  const W = 720, H = 150;
  const PAD = { t: 16, r: 12, b: 28, l: 28 };
  const cW  = W - PAD.l - PAD.r;
  const cH  = H - PAD.t - PAD.b;
  const n   = data.length;
  if (n < 2) return <div style={{ height: H, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-muted)", fontSize: 13 }}>Мэдээлэл хүрэлцэхгүй байна</div>;

  const maxIns = Math.max(...data.map((d) => d.inspections), 1);
  const maxVio = Math.max(...data.map((d) => d.violations), 1);
  const maxVal = Math.max(maxIns, maxVio, 1);

  const xOf  = (i: number) => PAD.l + (i / (n - 1)) * cW;
  const yIns = (v: number) => PAD.t + cH - (v / maxVal) * cH;
  const yVio = (v: number) => PAD.t + cH - (v / maxVal) * cH;

  const insLine = data.map((d, i) => `${xOf(i)},${yIns(d.inspections)}`).join(" ");
  const vioLine = data.map((d, i) => `${xOf(i)},${yVio(d.violations)}`).join(" ");
  const insArea = `${xOf(0)},${PAD.t + cH} ${insLine} ${xOf(n-1)},${PAD.t + cH}`;
  const vioArea = `${xOf(0)},${PAD.t + cH} ${vioLine} ${xOf(n-1)},${PAD.t + cH}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={H}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="ins-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1B3A6B" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1B3A6B" stopOpacity="0"    />
        </linearGradient>
        <linearGradient id="vio-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#C0392B" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#C0392B" stopOpacity="0"    />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[0, 0.33, 0.66, 1].map((t) => {
        const yy = PAD.t + cH * (1 - t);
        return (
          <line key={t} x1={PAD.l} x2={W - PAD.r} y1={yy} y2={yy}
            stroke="#E2E6ED" strokeWidth={0.8} strokeDasharray="4 4" />
        );
      })}

      {/* Area fills */}
      <polygon points={insArea} fill="url(#ins-g)" />
      <polygon points={vioArea} fill="url(#vio-g)" />

      {/* Lines */}
      <polyline points={insLine} fill="none" stroke="#1B3A6B" strokeWidth={2.2}
        strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={vioLine} fill="none" stroke="#C0392B" strokeWidth={2.2}
        strokeLinecap="round" strokeLinejoin="round" />

      {/* Dots on data points */}
      {data.map((d, i) => (
        <g key={i}>
          {d.inspections > 0 && (
            <circle cx={xOf(i)} cy={yIns(d.inspections)} r={3.5} fill="#1B3A6B" />
          )}
          {d.violations > 0 && (
            <circle cx={xOf(i)} cy={yVio(d.violations)} r={3.5} fill="#C0392B" />
          )}
        </g>
      ))}

      {/* X-axis labels */}
      {data.map((d, i) => (
        <text key={i} x={xOf(i)} y={H - 4} textAnchor="middle"
          fontSize={9} fontFamily="IBM Plex Sans, sans-serif" fill="#9BAABB">
          {d.month}
        </text>
      ))}
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────
   Org horizontal bar row
   ────────────────────────────────────────────────────────── */
function OrgBarRow({ item, max }: { item: OrgBreakdown; max: number }) {
  const pct = max > 0 ? (item.inspections / max) * 100 : 0;
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
          {item.code}
        </span>
        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
          {item.inspections}
        </span>
      </div>
      <div style={{ height: 5, backgroundColor: "var(--color-border)", borderRadius: 3 }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            backgroundColor: "var(--color-primary)",
            borderRadius: 3,
            transition: "width 0.9s ease-out",
          }}
        />
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Card shell
   ────────────────────────────────────────────────────────── */
function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid var(--color-border)",
        borderRadius: 12,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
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
      <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
        {title}
      </span>
      {sub && (
        <span style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
          {sub}
        </span>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Type badge
   ────────────────────────────────────────────────────────── */
const TYPE_BADGE_STYLE: Record<InspectionType, { bg: string; color: string }> = {
  planned:     { bg: "#E8EDF5", color: "#1B3A6B" },
  preventive:  { bg: "#E6F4ED", color: "#1A7A4A" },
  performance: { bg: "#FDF3DC", color: "#B45E0C" },
  unplanned:   { bg: "#FDECEA", color: "#C0392B" },
};

function TypeBadge({ type }: { type: InspectionType }) {
  const s = TYPE_BADGE_STYLE[type] ?? { bg: "#f0f0f0", color: "#555" };
  return (
    <span
      style={{
        backgroundColor: s.bg, color: s.color,
        borderRadius: 999, padding: "3px 10px",
        fontSize: 11, fontWeight: 500,
        fontFamily: '"IBM Plex Sans", sans-serif',
        whiteSpace: "nowrap",
      }}
    >
      {inspectionTypeLabel(type)}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────
   Status badge for violation count
   ────────────────────────────────────────────────────────── */
function ViolBadge({ count }: { count: number }) {
  if (count === 0)
    return <span style={{ color: "var(--color-text-muted)", fontSize: 12 }}>—</span>;
  return (
    <span
      style={{
        backgroundColor: "var(--color-danger-light)",
        color: "var(--color-danger)",
        borderRadius: 999, padding: "3px 10px",
        fontSize: 11, fontWeight: 500,
        fontFamily: '"IBM Plex Sans", sans-serif',
      }}
    >
      {count} зөрчил
    </span>
  );
}

/* ──────────────────────────────────────────────────────────
   Main dashboard page
   ────────────────────────────────────────────────────────── */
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

  /* sparkline data = monthly amounts */
  const sparkData = (stats?.monthlyTrend ?? []).map((m) => m.amount);
  const typeTotal = (stats?.typeBreakdown ?? []).reduce((s, t) => s + t.count, 0);
  const maxOrg    = Math.max(...(stats?.orgBreakdown ?? []).map((o) => o.inspections), 1);

  const TH: React.CSSProperties = {
    padding: "0 16px",
    textAlign: "left",
    fontFamily: '"IBM Plex Sans", sans-serif',
    fontSize: 11,
    fontWeight: 500,
    color: "var(--color-text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    whiteSpace: "nowrap",
  };

  return (
    <>
      <Head>
        <title>Дашбоард — ХЗДХЯ Хяналт шалгалт</title>
      </Head>

      {/* ── Top row ─────────────────────────────────────── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 16,
          marginBottom: 20,
        }}
      >
        {/* Mini stat: plans */}
        <Card style={{ padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 8 }}>
            Нийт төлөвлөгөө
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 34, color: "var(--color-text-primary)", lineHeight: 1 }}>
            {isLoading ? "—" : animPlans}
          </div>
          <div style={{ marginTop: 4, fontSize: 12, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            {year} он
          </div>
        </Card>

        {/* Mini stat: completion */}
        <Card style={{ padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 8 }}>
            Биелэлт
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
            <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 34, color: "var(--color-text-primary)", lineHeight: 1 }}>
              {isLoading ? "—" : `${animPct}%`}
            </div>
          </div>
          {/* Progress bar */}
          <div style={{ marginTop: 10, height: 5, backgroundColor: "var(--color-border)", borderRadius: 3 }}>
            <div
              style={{
                height: "100%",
                width: `${stats?.completionPct ?? 0}%`,
                backgroundColor: "var(--color-primary)",
                borderRadius: 3,
                transition: "width 1.2s ease-out",
              }}
            />
          </div>
        </Card>

        {/* Mini stat: violations */}
        <Card style={{ padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 8 }}>
            Нийт зөрчил
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 34, color: "var(--color-danger)", lineHeight: 1 }}>
            {isLoading ? "—" : animViol}
          </div>
          <div style={{ marginTop: 4, fontSize: 12, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Тогтоогдсон зөрчил
          </div>
        </Card>

        {/* Mini stat: amount */}
        <Card style={{ padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 8 }}>
            Зөрчлийн дүн
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, color: "var(--color-accent)", lineHeight: 1, wordBreak: "break-all" }}>
            {isLoading ? "—" : formatMoney(animAmount)}
          </div>
          <div style={{ marginTop: 4, fontSize: 12, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Нийт мөнгөн дүн
          </div>
        </Card>
      </div>

      {/* ── Middle row: hero + donut + bars ─────────────── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.2fr 1.2fr",
          gap: 16,
          marginBottom: 20,
        }}
      >
        {/* Hero card — total amount + sparkline */}
        <Card>
          <div style={{ padding: "20px 24px 0" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 10 }}>
                  Нийт зөрчлийн дүн
                </div>
                <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 40, color: "var(--color-text-primary)", lineHeight: 1, letterSpacing: "-0.5px" }}>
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
                      fontWeight: 500,
                      fontFamily: '"IBM Plex Sans", sans-serif',
                    }}
                  >
                    {animViol} зөрчил
                  </span>
                  <span style={{ fontSize: 12, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
                    {year} онд
                  </span>
                </div>
              </div>
              <div style={{ marginTop: 4 }}>
                <Sparkline data={sparkData.length >= 2 ? sparkData : [0, 1, 2, 3, 4, 5]} color="#1B3A6B" />
              </div>
            </div>
          </div>
          {/* Bottom strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid var(--color-border)",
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
                  borderRight: i === 0 ? "1px solid var(--color-border)" : "none",
                }}
              >
                <div style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif', marginBottom: 4 }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 22, color: "var(--color-text-primary)" }}>
                  {isLoading ? "—" : item.value}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Donut card — inspection type breakdown */}
        <Card>
          <CardHeader title="Шалгалтын төрлөөр" sub={`${year} он`} />
          <div style={{ padding: "16px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              {isLoading ? (
                <div style={{ width: 112, height: 112, borderRadius: "50%", border: "14px solid var(--color-border)" }} />
              ) : (
                <DonutChart segments={stats?.typeBreakdown ?? []} total={typeTotal} />
              )}
            </div>
            {/* Legend */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {(stats?.typeBreakdown ?? []).map((seg) => (
                <div key={seg.type} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: seg.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: "var(--color-text-secondary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
                      {seg.label}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
                    {typeTotal > 0 ? Math.round((seg.count / typeTotal) * 100) : 0}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Bars card — org breakdown */}
        <Card>
          <CardHeader title="Байгууллагаар" sub={`${year} он`} />
          <div style={{ padding: "16px 20px" }}>
            {isLoading ? (
              <div style={{ color: "var(--color-text-muted)", fontSize: 13 }}>Ачааллаж байна...</div>
            ) : (stats?.orgBreakdown ?? []).length === 0 ? (
              <div style={{ color: "var(--color-text-muted)", fontSize: 13, padding: "16px 0" }}>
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
                  borderTop: "1px solid var(--color-border)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                  fontFamily: '"IBM Plex Sans", sans-serif',
                }}
              >
                {(stats?.orgBreakdown ?? []).reduce((s, o) => s + o.inspections, 0)} нийт шалгалт
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* ── Monthly chart ────────────────────────────────── */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ padding: "16px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
              Сарын дүн — {year}
            </div>
            <div style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif', marginTop: 2 }}>
              Хяналт шалгалт ба зөрчлийн динамик
            </div>
          </div>
          {/* Legend */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {[
              { color: "#1B3A6B", label: "Шалгалт" },
              { color: "#C0392B", label: "Зөрчил"  },
            ].map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 3, backgroundColor: l.color, borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: "var(--color-text-secondary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: "16px 20px 8px" }}>
          {isLoading ? (
            <div style={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-muted)", fontSize: 13 }}>
              Ачааллаж байна...
            </div>
          ) : (
            <MonthlyChart data={stats?.monthlyTrend ?? []} />
          )}
        </div>
      </Card>

      {/* ── Recent inspections table ─────────────────────── */}
      <Card>
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Хяналт шалгалтын тойм
          </div>
          <span style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Сүүлийн 6
          </span>
        </div>

        {isLoading ? (
          <div style={{ padding: 32, textAlign: "center", color: "var(--color-text-muted)", fontSize: 13 }}>
            Ачааллаж байна...
          </div>
        ) : (stats?.recentInspections ?? []).length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 13 }}>
            {year} онд хяналт шалгалт байхгүй байна
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ height: 36, backgroundColor: "#FAFBFC" }}>
                <th style={TH}>Байгууллага</th>
                <th style={TH}>Төрөл</th>
                <th style={TH}>Сэдэв</th>
                <th style={TH}>Эхэлсэн</th>
                <th style={TH}>Дууссан</th>
                <th style={TH}>Ахлагч</th>
                <th style={{ ...TH, textAlign: "right" }}>Зөрчил</th>
              </tr>
            </thead>
            <tbody>
              {stats!.recentInspections.map((ins, i) => (
                <tr
                  key={ins.id}
                  style={{
                    height: 48,
                    borderTop: "1px solid var(--color-border)",
                    backgroundColor: i % 2 === 0 ? "#fff" : "#FAFBFC",
                    transition: "background-color 100ms",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLTableRowElement).style.backgroundColor = "var(--color-primary-light)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLTableRowElement).style.backgroundColor = i % 2 === 0 ? "#fff" : "#FAFBFC"; }}
                >
                  <td style={{ padding: "0 16px", fontWeight: 500, color: "var(--color-text-primary)", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {ins.inspectedOrg}
                  </td>
                  <td style={{ padding: "0 16px" }}>
                    <TypeBadge type={ins.type} />
                  </td>
                  <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {ins.subject}
                  </td>
                  <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", whiteSpace: "nowrap" }}>
                    {format(new Date(ins.startDate), "yyyy.MM.dd")}
                  </td>
                  <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", whiteSpace: "nowrap" }}>
                    {format(new Date(ins.endDate), "yyyy.MM.dd")}
                  </td>
                  <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                    {ins.teamLeader}
                  </td>
                  <td style={{ padding: "0 16px", textAlign: "right" }}>
                    <ViolBadge count={ins.violationCount} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </>
  );
}

export default withAuth(DashboardPage);
