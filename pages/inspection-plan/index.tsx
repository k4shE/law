import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { useFilterStore } from "@/lib/filter-store";
import { useGridViewPreference } from "@/lib/useGridViewPreference";
import { listInspectionPlans, deleteInspectionPlan, type InspectionPlanRecord } from "@/lib/services/inspection-plan.service";
import ListHeader from "@/components/common/ListHeader";
import AddButton from "@/components/common/AddButton";
import SearchInput from "@/components/common/SearchInput";
import ViewToggle from "@/components/common/ViewToggle";
import PaginationBar from "@/components/common/PaginationBar";
import ConfirmDeleteModal from "@/components/common/ConfirmDeleteModal";
import InspectionPlanList from "@/components/inspection-plan/InspectionPlanList";
import InspectionPlanGrid from "@/components/inspection-plan/InspectionPlanGrid";
import InspectionPlanEmptyState from "@/components/inspection-plan/InspectionPlanEmptyState";

const PAGE_SIZE = 20;

function InspectionPlanIndexPage() {
  const router = useRouter();
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const editable = can(user, "inspection-plan", "create");
  const canUpdate = can(user, "inspection-plan", "update");
  const canDelete = can(user, "inspection-plan", "delete");
  const [view, setView] = useGridViewPreference("inspection-plan");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<InspectionPlanRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["inspection-plans", year, orgId, search, page],
    queryFn: () => listInspectionPlans({ year, orgId: orgId || undefined, search, page, pageSize: PAGE_SIZE }),
  });

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    await deleteInspectionPlan(deleting.id);
    qc.invalidateQueries({ queryKey: ["inspection-plans"] });
    setDeleting(null);
    setIsDeleting(false);
  }

  return (
    <>
      <Head><title>Хяналт шалгалтын жилийн төлөвлөгөө</title></Head>

      <ListHeader
        title="Жилийн төлөвлөгөө"
        actions={
          <>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
            <ViewToggle view={view} onChange={setView} />
            {editable && (
              <AddButton label="Төлөвлөгөө нэмэх" onClick={() => router.push("/inspection-plan/new")} />
            )}
          </>
        }
      />

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <InspectionPlanEmptyState onCreate={editable ? () => router.push("/inspection-plan/new") : undefined} />
        ) : view === "list" ? (
          <InspectionPlanList
            items={items}
            onView={(item) => router.push(`/inspection-plan/view/${item.id}`)}
            onEdit={canUpdate ? (item) => router.push(`/inspection-plan/${item.id}`) : undefined}
            onDelete={canDelete ? setDeleting : undefined}
          />
        ) : (
          <div style={{ padding: 20 }}>
            <InspectionPlanGrid
              items={items}
              onView={(item) => router.push(`/inspection-plan/view/${item.id}`)}
              onEdit={canUpdate ? (item) => router.push(`/inspection-plan/${item.id}`) : undefined}
              onDelete={canDelete ? setDeleting : undefined}
            />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {deleting && (
        <ConfirmDeleteModal
          itemName={deleting.subject}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}

export default withAuth(InspectionPlanIndexPage);
