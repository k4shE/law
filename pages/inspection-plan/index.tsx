import Head from "next/head";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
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
import CreateInspectionPlan from "@/components/inspection-plan/CreateInspectionPlan";
import EditInspectionPlan from "@/components/inspection-plan/EditInspectionPlan";

const PAGE_SIZE = 20;

function InspectionPlanIndexPage() {
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const [view, setView] = useGridViewPreference("inspection-plan");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<InspectionPlanRecord | null>(null);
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
            <AddButton label="Төлөвлөгөө нэмэх" onClick={() => setCreating(true)} />
          </>
        }
      />

      <div style={{ backgroundColor: "#fff", border: "1px solid var(--color-border)", borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <InspectionPlanEmptyState onCreate={() => setCreating(true)} />
        ) : view === "list" ? (
          <InspectionPlanList items={items} onEdit={setEditing} onDelete={setDeleting} />
        ) : (
          <div style={{ padding: 20 }}>
            <InspectionPlanGrid items={items} onEdit={setEditing} onDelete={setDeleting} />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {creating && (
        <CreateInspectionPlan
          onClose={() => setCreating(false)}
          onCreated={() => qc.invalidateQueries({ queryKey: ["inspection-plans"] })}
        />
      )}
      {editing && (
        <EditInspectionPlan
          item={editing as never}
          onClose={() => setEditing(null)}
          onUpdated={() => qc.invalidateQueries({ queryKey: ["inspection-plans"] })}
        />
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
