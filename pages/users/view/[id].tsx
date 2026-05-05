import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Pencil } from "lucide-react";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can, ROLE_LABEL } from "@/lib/admin-access";
import { getUser } from "@/lib/services/user.service";
import FormPage from "@/components/common/FormPage";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import DetailField from "@/components/common/DetailField";
import ActiveStatusBadge from "@/components/common/ActiveStatusBadge";
import type { UserRole } from "@/lib/auth-store";

function fmtDate(s?: string | null) {
  if (!s) return null;
  try { return format(new Date(s), "yyyy.MM.dd HH:mm"); } catch { return s; }
}

function ViewUserPage() {
  const router = useRouter();
  const { id } = router.query;
  const me = useAuthStore((s) => s.user);
  const canUpdate = can(me, "user", "update");

  const { data: item, isLoading } = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id as string),
    enabled: !!id,
  });

  return (
    <>
      <Head><title>Хэрэглэгч — Үзэх</title></Head>
      <FormPage
        title={item ? `${item.fullName} (@${item.username})` : "Хэрэглэгч"}
        backHref="/users"
        actions={
          canUpdate && item ? (
            <button
              onClick={() => router.push(`/users/${item.id}`)}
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
            <FormSection title="Бүртгэл" first>
              <FormGrid>
                <DetailField label="Нэвтрэх нэр">
                  <span style={{ fontFamily: "monospace" }}>{item.username}</span>
                </DetailField>
                <DetailField label="И-мэйл">{item.email}</DetailField>
              </FormGrid>
            </FormSection>

            <FormSection title="Хувийн мэдээлэл">
              <FormGrid>
                <DetailField label="Овог">{item.lastName}</DetailField>
                <DetailField label="Нэр">{item.firstName}</DetailField>
              </FormGrid>
              <DetailField label="Бүтэн нэр">{item.fullName}</DetailField>
            </FormSection>

            <FormSection title="Эрх ба байгууллага">
              <FormGrid>
                <DetailField label="Эрх">
                  {ROLE_LABEL[item.role as UserRole] ?? item.role}
                </DetailField>
                <DetailField label="Байгууллага">
                  {item.organization ? `${item.organization.code} — ${item.organization.name}` : null}
                </DetailField>
              </FormGrid>
            </FormSection>

            <FormSection title="Төлөв">
              <FormGrid>
                <DetailField label="Идэвх">
                  <ActiveStatusBadge active={item.active} />
                </DetailField>
                <DetailField label="Бүртгэгдсэн">{fmtDate(item.createdAt)}</DetailField>
              </FormGrid>
            </FormSection>
          </>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(ViewUserPage);
