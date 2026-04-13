import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { withAuth } from "@/lib/with-auth";
import ListHeader from "@/components/common/ListHeader";
import { cn } from "@/lib/utils";
import StepOverview from "@/components/inspection/detail/StepOverview";
import StepViolations from "@/components/inspection/detail/StepViolations";
import StepDocuments from "@/components/inspection/detail/StepDocuments";
import type { Inspection } from "@/components/inspection/InspectionList";

const TABS = [
  { key: "overview", label: "Ерөнхий мэдээлэл" },
  { key: "violations", label: "Илэрсэн зөрчил" },
  { key: "documents", label: "Баримт бичиг" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

// Placeholder until API is wired up.
const PLACEHOLDER: Inspection = {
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

function InspectionDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [tab, setTab] = useState<TabKey>("overview");

  return (
    <>
      <Head><title>Шалгалт #{id}</title></Head>
      <ListHeader title={`Дотоод хяналт шалгалт #${id}`} />
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200 px-6">
          <nav className="flex gap-6">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "py-4 text-sm font-medium border-b-2 -mb-px",
                  tab === t.key
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          {tab === "overview" && <StepOverview inspection={PLACEHOLDER} />}
          {tab === "violations" && (
            <StepViolations violations={[]} totalAmount={0} />
          )}
          {tab === "documents" && (
            <StepDocuments documents={[]} onUpload={() => {}} />
          )}
        </div>
      </div>
    </>
  );
}

export default withAuth(InspectionDetailPage);
