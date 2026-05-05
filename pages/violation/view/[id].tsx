import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { Pencil } from "lucide-react";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { getViolation } from "@/lib/services/violation.service";
import { formatMoney } from "@/lib/utils";
import FormPage from "@/components/common/FormPage";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import DetailField from "@/components/common/DetailField";

function ViewViolationPage() {
  const router = useRouter();
  const { id } = router.query;
  const user = useAuthStore((s) => s.user);
  const canUpdate = can(user, "violation", "update");

  const { data: item, isLoading } = useQuery({
    queryKey: ["violation", id],
    queryFn: () => getViolation(id as string),
    enabled: !!id,
  });

  return (
    <>
      <Head><title>Зөрчил — Үзэх</title></Head>
      <FormPage
        title={item ? `${item.offenderName} — ${item.inspectedOrg}` : "Зөрчил"}
        backHref="/violation"
        actions={
          canUpdate && item ? (
            <button
              onClick={() => router.push(`/violation/${item.id}`)}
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
            <FormSection title="Холбогдогч" first>
              <FormGrid>
                <DetailField label="Албан тушаал">{item.offenderPosition}</DetailField>
                <DetailField label="Овог нэр">{item.offenderName}</DetailField>
              </FormGrid>
              <FormGrid>
                <DetailField label="Байгууллага">{item.inspectedOrg}</DetailField>
                <DetailField label="Жил">{item.year}</DetailField>
              </FormGrid>
            </FormSection>

            <FormSection title="Зөрчлийн агуулга">
              <DetailField label="Тайлбар" multiline>{item.summary}</DetailField>
              <FormGrid>
                <DetailField label="Мөнгөн дүн">
                  <span style={{ color: item.amount > 0 ? "var(--color-danger)" : "var(--text3)", fontWeight: 600 }}>
                    {item.amount > 0 ? formatMoney(item.amount) : "—"}
                  </span>
                </DetailField>
                <DetailField label="Зүйл, хэсэг">{item.article}</DetailField>
              </FormGrid>
              <DetailField label="Зөрчигдсөн хууль">{item.violatedLaw}</DetailField>
            </FormSection>

            {(item.orgComment || item.proposedAction || item.teamComment) && (
              <FormSection title="Тайлбар, шийдвэр">
                {item.orgComment && (
                  <DetailField label="Байгууллагын тайлбар" multiline>{item.orgComment}</DetailField>
                )}
                {item.proposedAction && (
                  <DetailField label="Авах арга хэмжээ" multiline>{item.proposedAction}</DetailField>
                )}
                {item.teamComment && (
                  <DetailField label="Багийн тайлбар" multiline>{item.teamComment}</DetailField>
                )}
              </FormSection>
            )}
          </>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(ViewViolationPage);
