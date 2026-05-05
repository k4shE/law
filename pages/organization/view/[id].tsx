import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Pencil } from "lucide-react";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { isSysadmin } from "@/lib/admin-access";
import { getOrganization } from "@/lib/services/organization.service";
import FormPage from "@/components/common/FormPage";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import DetailField from "@/components/common/DetailField";
import ActiveStatusBadge from "@/components/common/ActiveStatusBadge";

function fmtDate(s?: string | null) {
  if (!s) return null;
  try { return format(new Date(s), "yyyy.MM.dd"); } catch { return s; }
}

function ViewOrganizationPage() {
  const router = useRouter();
  const { id } = router.query;
  const user = useAuthStore((s) => s.user);
  const canUpdate = isSysadmin(user);

  const { data: item, isLoading } = useQuery({
    queryKey: ["organization", id],
    queryFn: () => getOrganization(id as string),
    enabled: !!id,
  });

  return (
    <>
      <Head><title>Байгууллага — Үзэх</title></Head>
      <FormPage
        title={item ? `${item.code} — ${item.name}` : "Байгууллага"}
        backHref="/organization"
        actions={
          canUpdate && item ? (
            <button
              onClick={() => router.push(`/organization/${item.id}`)}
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
                <DetailField label="Нэр">{item.name}</DetailField>
                <DetailField label="Код">{item.code}</DetailField>
              </FormGrid>
              <FormGrid>
                <DetailField label="Төрөл">{item.type}</DetailField>
                <DetailField label="Холбоо барих и-мэйл">{item.contactEmail}</DetailField>
              </FormGrid>
            </FormSection>

            <FormSection title="Төлөв">
              <FormGrid>
                <DetailField label="Идэвх">
                  <ActiveStatusBadge active={item.active} />
                </DetailField>
                <DetailField label="Бүртгэгдсэн">{fmtDate((item as { createdAt?: string }).createdAt)}</DetailField>
              </FormGrid>
            </FormSection>
          </>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(ViewOrganizationPage);
