import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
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

const PAGE_SIZE = 20;

function ViolationIndexPage() {
  const router = useRouter();
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const editable = can(user, "violation", "create");
  const canUpdate = can(user, "violation", "update");
  const canDelete = can(user, "violation", "delete");
  const [view, setView] = useGridViewPreference("violation");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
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
            {editable && (
              <AddButton label="Зөрчил нэмэх" onClick={() => router.push("/violation/new")} />
            )}
          </>
        }
      />

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <ViolationEmptyState onCreate={editable ? () => router.push("/violation/new") : undefined} />
        ) : view === "list" ? (
          <ViolationList
            items={items}
            onView={(item) => router.push(`/violation/view/${item.id}`)}
            onEdit={canUpdate ? (item) => router.push(`/violation/${item.id}`) : undefined}
            onDelete={canDelete ? setDeleting : undefined}
          />
        ) : (
          <div style={{ padding: 20 }}>
            <ViolationGrid
              items={items}
              onView={(item) => router.push(`/violation/view/${item.id}`)}
              onEdit={canUpdate ? (item) => router.push(`/violation/${item.id}`) : undefined}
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
