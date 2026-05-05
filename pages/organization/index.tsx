import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { isSysadmin } from "@/lib/admin-access";
import { useGridViewPreference } from "@/lib/useGridViewPreference";
import { listOrganizations, deleteOrganization } from "@/lib/services/organization.service";
import type { Organization } from "@/components/organization/OrganizationList";
import ListHeader from "@/components/common/ListHeader";
import AddButton from "@/components/common/AddButton";
import SearchInput from "@/components/common/SearchInput";
import ViewToggle from "@/components/common/ViewToggle";
import PaginationBar from "@/components/common/PaginationBar";
import ConfirmDeleteModal from "@/components/common/ConfirmDeleteModal";
import OrganizationList from "@/components/organization/OrganizationList";
import OrganizationGrid from "@/components/organization/OrganizationGrid";
import OrganizationEmptyState from "@/components/organization/OrganizationEmptyState";

const PAGE_SIZE = 20;

function OrganizationIndexPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const editable = isSysadmin(user);
  const [view, setView] = useGridViewPreference("organization");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<Organization | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: allItems = [], isLoading } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
  });

  const filtered = allItems.filter(
    (o) =>
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.code.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.length;
  const items = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    await deleteOrganization(deleting.id);
    qc.invalidateQueries({ queryKey: ["organizations"] });
    setDeleting(null);
    setIsDeleting(false);
  }

  return (
    <>
      <Head><title>Байгууллагын бүртгэл</title></Head>

      <ListHeader
        title="Байгууллагын бүртгэл"
        actions={
          <>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
            <ViewToggle view={view} onChange={setView} />
            {editable && (
              <AddButton label="Байгууллага нэмэх" onClick={() => router.push("/organization/new")} />
            )}
          </>
        }
      />

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <OrganizationEmptyState onCreate={editable ? () => router.push("/organization/new") : undefined} />
        ) : view === "list" ? (
          <OrganizationList
            items={items}
            onView={(item) => router.push(`/organization/view/${item.id}`)}
            onEdit={editable ? (item) => router.push(`/organization/${item.id}`) : undefined}
            onDelete={editable ? setDeleting : undefined}
          />
        ) : (
          <div style={{ padding: 20 }}>
            <OrganizationGrid
              items={items}
              onView={(item) => router.push(`/organization/view/${item.id}`)}
              onEdit={editable ? (item) => router.push(`/organization/${item.id}`) : undefined}
              onDelete={editable ? setDeleting : undefined}
            />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {deleting && (
        <ConfirmDeleteModal
          itemName={deleting.name}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}

export default withAuth(OrganizationIndexPage);
