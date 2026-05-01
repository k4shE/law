import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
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

const PAGE_SIZE = 20;

function InspectionIndexPage() {
  const router = useRouter();
  const { year, orgId } = useFilterStore();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const editable = can(user, "inspection", "create");
  const [view, setView] = useGridViewPreference("inspection");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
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
            {editable && (
              <AddButton label="Шалгалт нэмэх" onClick={() => router.push("/inspection/new")} />
            )}
          </>
        }
      />

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <InspectionEmptyState onCreate={editable ? () => router.push("/inspection/new") : undefined} />
        ) : view === "list" ? (
          <InspectionList
            items={items}
            onView={(item) => router.push(`/inspection/${item.id}`)}
            onEdit={(item) => router.push(`/inspection/${item.id}?tab=edit`)}
            onDelete={setDeleting}
          />
        ) : (
          <div style={{ padding: 20 }}>
            <InspectionGrid
              items={items}
              onView={(item) => router.push(`/inspection/${item.id}`)}
              onEdit={(item) => router.push(`/inspection/${item.id}?tab=edit`)}
              onDelete={setDeleting}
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

export default withAuth(InspectionIndexPage);
