import Head from "next/head";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useFilterStore } from "@/lib/filter-store";
import { useGridViewPreference } from "@/lib/useGridViewPreference";
import { listViolations, deleteViolation, type ViolationRecord } from "@/lib/services/violation.service";
import ListHeader from "@/components/common/ListHeader";
import AddButton from "@/components/common/AddButton";
import SearchInput from "@/components/common/SearchInput";
import ViewToggle from "@/components/common/ViewToggle";
import PaginationBar from "@/components/common/PaginationBar";
import ConfirmDeleteModal from "@/components/common/ConfirmDeleteModal";
import ViolationList from "@/components/violation/ViolationList";
import ViolationGrid from "@/components/violation/ViolationGrid";
import ViolationEmptyState from "@/components/violation/ViolationEmptyState";
import CreateViolation from "@/components/violation/CreateViolation";
import EditViolation from "@/components/violation/EditViolation";

const PAGE_SIZE = 20;

function ViolationIndexPage() {
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const [view, setView] = useGridViewPreference("violation");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ViolationRecord | null>(null);
  const [deleting, setDeleting] = useState<ViolationRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["violations", year, orgId, search, page],
    queryFn: () => listViolations({ year, orgId: orgId || undefined, search, page, pageSize: PAGE_SIZE }),
  });

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    await deleteViolation(deleting.id);
    qc.invalidateQueries({ queryKey: ["violations"] });
    setDeleting(null);
    setIsDeleting(false);
  }

  return (
    <>
      <Head><title>Алдаа, зөрчлийн бүртгэл</title></Head>

      <ListHeader
        title="Алдаа, зөрчлийн бүртгэл"
        actions={
          <>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
            <ViewToggle view={view} onChange={setView} />
            <AddButton label="Зөрчил нэмэх" onClick={() => setCreating(true)} />
          </>
        }
      />

      <div style={{ backgroundColor: "#fff", border: "1px solid var(--color-border)", borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <ViolationEmptyState onCreate={() => setCreating(true)} />
        ) : view === "list" ? (
          <ViolationList items={items} onEdit={setEditing} onDelete={setDeleting} />
        ) : (
          <div style={{ padding: 20 }}>
            <ViolationGrid items={items} onEdit={setEditing} onDelete={setDeleting} />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {creating && (
        <CreateViolation
          onClose={() => setCreating(false)}
          onCreated={() => qc.invalidateQueries({ queryKey: ["violations"] })}
        />
      )}
      {editing && (
        <EditViolation
          item={editing as never}
          onClose={() => setEditing(null)}
          onUpdated={() => qc.invalidateQueries({ queryKey: ["violations"] })}
        />
      )}
      {deleting && (
        <ConfirmDeleteModal
          itemName={deleting.summary}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}

export default withAuth(ViolationIndexPage);
