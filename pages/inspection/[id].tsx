import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { getInspection, updateInspection } from "@/lib/services/inspection.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionSettingsForm from "@/components/inspection/InspectionSettingsForm";
import StepOverview from "@/components/inspection/detail/StepOverview";
import StepViolations from "@/components/inspection/detail/StepViolations";
import AttachmentField from "@/components/ui/AttachmentField";
import type { Inspection } from "@/components/inspection/InspectionList";

const TABS = [
  { key: "overview",    label: "Ерөнхий мэдээлэл" },
  { key: "violations",  label: "Илэрсэн зөрчил"   },
  { key: "documents",   label: "Баримт бичиг"      },
  { key: "edit",        label: "Засах"              },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function InspectionDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const qc = useQueryClient();
  const [tab, setTab] = useState<TabKey>("overview");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [docFiles, setDocFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const { data: item, isLoading } = useQuery({
    queryKey: ["inspection", id],
    queryFn: () => getInspection(id as string),
    enabled: !!id,
  });

  // Honour ?tab=edit from the list page "edit" action
  useEffect(() => {
    if (router.query.tab === "edit") setTab("edit");
  }, [router.query.tab]);

  const methods = useForm();

  useEffect(() => {
    if (item) methods.reset(item);
  }, [item, methods]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await updateInspection(id as string, data as never);
    qc.invalidateQueries({ queryKey: ["inspections"] });
    qc.invalidateQueries({ queryKey: ["inspection", id] });
    setIsSubmitting(false);
    setTab("overview");
  }

  async function handleDocUpload() {
    if (!docFiles.length || !id) return;
    setIsUploading(true);
    await uploadAll(id as string, "inspection", docFiles);
    setDocFiles([]);
    qc.invalidateQueries({ queryKey: ["attachments", id, "inspection"] });
    setIsUploading(false);
  }

  const placeholder: Inspection = {
    id: "",
    inspectedOrg: "—",
    orgId: "",
    type: "planned",
    subject: "—",
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    teamLeader: "—",
    members: [],
    secretary: "—",
    violationCount: 0,
    violationAmount: 0,
    resolution: "—",
    year: new Date().getFullYear(),
  };

  return (
    <>
      <Head><title>Шалгалт #{id}</title></Head>

      <FormPage
        title={`Дотоод хяналт шалгалт #${id}`}
        backHref="/inspection"
      >
        <div style={{ borderBottom: "1px solid var(--border)", marginBottom: 24, marginLeft: -32, marginRight: -32, paddingLeft: 32 }}>
          <nav style={{ display: "flex", gap: 0 }}>
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  padding: "10px 20px",
                  fontSize: 13.5,
                  fontWeight: tab === t.key ? 600 : 500,
                  color: tab === t.key ? "var(--primary)" : "var(--text2)",
                  border: "none",
                  background: "none",
                  borderBottom: tab === t.key ? "2px solid var(--primary)" : "2px solid transparent",
                  marginBottom: -1,
                  cursor: "pointer",
                  transition: "color 100ms",
                }}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>
            Ачааллаж байна...
          </div>
        ) : (
          <>
            {tab === "overview" && <StepOverview inspection={item ?? placeholder} />}
            {tab === "violations" && <StepViolations violations={[]} totalAmount={0} />}
            {tab === "documents" && (
              <>
                <AttachmentField entityId={id as string} entityType="inspection" files={docFiles} onFilesChange={setDocFiles} />
                {docFiles.length > 0 && (
                  <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      onClick={handleDocUpload}
                      disabled={isUploading}
                      style={{
                        padding: "8px 18px",
                        fontSize: 13.5,
                        fontWeight: 600,
                        backgroundColor: "var(--primary)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        cursor: "pointer",
                        opacity: isUploading ? 0.7 : 1,
                        transition: "background-color 100ms, opacity 100ms",
                      }}
                      onMouseEnter={(e) => { if (!isUploading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primaryH)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primary)"; }}
                    >
                      {isUploading ? "Хадгалж байна..." : "Хадгалах"}
                    </button>
                  </div>
                )}
              </>
            )}
            {tab === "edit" && (
              <FormProvider {...methods}>
                <InspectionSettingsForm />
                <FormActionBar
                  onCancel={() => setTab("overview")}
                  onSubmit={methods.handleSubmit(onSubmit)}
                  isSubmitting={isSubmitting}
                  submitLabel="Хадгалах"
                />
              </FormProvider>
            )}
          </>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(InspectionDetailPage);
