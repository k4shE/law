import Head from "next/head";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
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
import CreateOrganization from "@/components/organization/CreateOrganization";
import EditOrganization from "@/components/organization/EditOrganization";

const PAGE_SIZE = 20;

function OrganizationIndexPage() {
  const qc = useQueryClient();
  const [view, setView] = useGridViewPreference("organization");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Organization | null>(null);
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
            <AddButton label="Байгууллага нэмэх" onClick={() => setCreating(true)} />
          </>
        }
      />

      <div style={{ backgroundColor: "#fff", border: "1px solid var(--color-border)", borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <OrganizationEmptyState onCreate={() => setCreating(true)} />
        ) : view === "list" ? (
          <OrganizationList items={items} onEdit={setEditing} onDelete={setDeleting} />
        ) : (
          <div style={{ padding: 20 }}>
            <OrganizationGrid items={items} onEdit={setEditing} onDelete={setDeleting} />
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {creating && (
        <CreateOrganization
          onClose={() => setCreating(false)}
          onCreated={() => qc.invalidateQueries({ queryKey: ["organizations"] })}
        />
      )}
      {editing && (
        <EditOrganization
          item={editing}
          onClose={() => setEditing(null)}
          onUpdated={() => qc.invalidateQueries({ queryKey: ["organizations"] })}
        />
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
