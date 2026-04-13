import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useFilterStore } from "@/lib/filter-store";
import { useGridViewPreference } from "@/lib/useGridViewPreference";
import { listInspections, deleteInspection, type InspectionRecord } from "@/lib/services/inspection.service";
import ListHeader from "@/components/common/ListHeader";
import AddButton from "@/components/common/AddButton";
import SearchInput from "@/components/common/SearchInput";
import ViewToggle from "@/components/common/ViewToggle";
import PaginationBar from "@/components/common/PaginationBar";
import ConfirmDeleteModal from "@/components/common/ConfirmDeleteModal";
import InspectionList from "@/components/inspection/InspectionList";
import InspectionGrid from "@/components/inspection/InspectionGrid";
import InspectionEmptyState from "@/components/inspection/InspectionEmptyState";
import CreateInspection from "@/components/inspection/CreateInspection";
import EditInspection from "@/components/inspection/EditInspection";

const PAGE_SIZE = 20;

function InspectionIndexPage() {
  const router = useRouter();
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const [view, setView] = useGridViewPreference("inspection");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<InspectionRecord | null>(null);
  const [deleting, setDeleting] = useState<InspectionRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["inspections", year, orgId, search, page],
    queryFn: () => listInspections({ year, orgId: orgId || undefined, search, page, pageSize: PAGE_SIZE }),
  });

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    await deleteInspection(deleting.id);
    qc.invalidateQueries({ queryKey: ["inspections"] });
    setDeleting(null);
    setIsDeleting(false);
  }

  return (
    <>
      <Head><title>Дотоод хяналт шалгалт</title></Head>

      <ListHeader
        title="Дотоод хяналт шалгалт"
        actions={
          <>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
            <ViewToggle view={view} onChange={setView} />
            <AddButton label="Шалгалт нэмэх" onClick={() => setCreating(true)} />
          </>
        }
      />

      <div style={{ backgroundColor: "#fff", border: "1px solid var(--color-border)", borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <InspectionEmptyState onCreate={() => setCreating(true)} />
        ) : view === "list" ? (
          <InspectionList
            items={items}
            onView={(item) => router.push(`/inspection/${item.id}`)}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
        ) : (
          <div style={{ padding: 20 }}>
            <InspectionGrid
              items={items}
              onView={(item) => router.push(`/inspection/${item.id}`)}
              onEdit={setEditing}
              onDelete={setDeleting}
            />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {creating && (
        <CreateInspection
          onClose={() => setCreating(false)}
          onCreated={() => qc.invalidateQueries({ queryKey: ["inspections"] })}
        />
      )}
      {editing && (
        <EditInspection
          item={editing as never}
          onClose={() => setEditing(null)}
          onUpdated={() => qc.invalidateQueries({ queryKey: ["inspections"] })}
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

export default withAuth(InspectionIndexPage);
