import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { listUsers, deleteUser, type UserRecord } from "@/lib/services/user.service";
import ListHeader from "@/components/common/ListHeader";
import AddButton from "@/components/common/AddButton";
import SearchInput from "@/components/common/SearchInput";
import PaginationBar from "@/components/common/PaginationBar";
import ConfirmDeleteModal from "@/components/common/ConfirmDeleteModal";
import UserList from "@/components/user/UserList";
import UserEmptyState from "@/components/user/UserEmptyState";

const PAGE_SIZE = 20;

function UsersIndexPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const me = useAuthStore((s) => s.user);
  const canCreate = can(me, "user", "create");
  const canUpdate = can(me, "user", "update");
  const canDelete = can(me, "user", "delete");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<UserRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: allItems = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => listUsers(),
  });

  const filtered = allItems.filter((u) => {
    const q = search.toLowerCase();
    return (
      u.username.toLowerCase().includes(q) ||
      u.fullName.toLowerCase().includes(q)
    );
  });
  const total = filtered.length;
  const items = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      await deleteUser(deleting.id);
      qc.invalidateQueries({ queryKey: ["users"] });
      setDeleting(null);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <Head><title>Хэрэглэгчид</title></Head>

      <ListHeader
        title="Хэрэглэгчид"
        actions={
          <>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
            {canCreate && (
              <AddButton label="Хэрэглэгч нэмэх" onClick={() => router.push("/users/new")} />
            )}
          </>
        }
      />

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <UserEmptyState onCreate={canCreate ? () => router.push("/users/new") : undefined} />
        ) : (
          <UserList
            items={items}
            onView={(item) => router.push(`/users/view/${item.id}`)}
            onEdit={canUpdate ? (item) => router.push(`/users/${item.id}`) : undefined}
            onDelete={canDelete ? setDeleting : undefined}
          />
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}

      {deleting && (
        <ConfirmDeleteModal
          itemName={deleting.fullName || deleting.username}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}

export default withAuth(UsersIndexPage);
