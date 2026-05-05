import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Pencil } from "lucide-react";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { getInspectionPlan } from "@/lib/services/inspection-plan.service";
import { inspectionTypeLabel } from "@/lib/status";
import FormPage from "@/components/common/FormPage";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import DetailField from "@/components/common/DetailField";

function fmtDate(s?: string | null) {
  if (!s) return null;
  try { return format(new Date(s), "yyyy.MM.dd"); } catch { return s; }
}

function ViewInspectionPlanPage() {
  const router = useRouter();
  const { id } = router.query;
  const user = useAuthStore((s) => s.user);
  const canUpdate = can(user, "inspection-plan", "update");

  const { data: item, isLoading } = useQuery({
    queryKey: ["inspection-plan", id],
    queryFn: () => getInspectionPlan(id as string),
    enabled: !!id,
  });

  return (
    <>
      <Head><title>Төлөвлөгөө — Үзэх</title></Head>
      <FormPage
        title={item ? `${item.number} — ${item.subject}` : "Төлөвлөгөө"}
        backHref="/inspection-plan"
        actions={
          canUpdate && item ? (
            <button
              onClick={() => router.push(`/inspection-plan/${item.id}`)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 32,
                padding: "0 14px",
                fontSize: 13,
                fontWeight: 600,
                color: "#fff",
                background: "var(--primary)",
                border: "none",
                borderRadius: 7,
                cursor: "pointer",
              }}
            >
              <Pencil size={13} /> Засах
            </button>
          ) : null
        }
      >
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : !item ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-danger)", fontSize: 14 }}>Бичлэг олдсонгүй</div>
        ) : (
          <>
            <FormSection title="Үндсэн мэдээлэл" first>
              <FormGrid>
                <DetailField label="Дугаар">{item.number}</DetailField>
                <DetailField label="Ангилал">{inspectionTypeLabel(item.category)}</DetailField>
              </FormGrid>
              <FormGrid>
                <DetailField label="Сэдвийн нэр">{item.subject}</DetailField>
                <DetailField label="Хариуцах нэгж">{item.responsibleUnit}</DetailField>
              </FormGrid>
              <DetailField label="Хамрах хүрээ" multiline>{item.scope}</DetailField>
            </FormSection>

            <FormSection title="Хугацаа">
              <FormGrid>
                <DetailField label="Эхлэх огноо">{fmtDate(item.startDate)}</DetailField>
                <DetailField label="Дуусах огноо">{fmtDate(item.endDate)}</DetailField>
              </FormGrid>
              <FormGrid>
                <DetailField label="Жил">{item.year}</DetailField>
                <DetailField label="Байгууллага">
                  {item.organization ? `${item.organization.code} — ${item.organization.name}` : null}
                </DetailField>
              </FormGrid>
            </FormSection>

            {item.note && (
              <FormSection title="Нэмэлт">
                <DetailField label="Тайлбар, үндэслэл" multiline>{item.note}</DetailField>
              </FormSection>
            )}
          </>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(ViewInspectionPlanPage);
