import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { isSysadmin } from "@/lib/admin-access";
import {
  listRoles,
  listModules,
  listMatrix,
  setMatrixCell,
  type Role,
  type Module,
  type RoleModule,
} from "@/lib/services/permission.service";
import { Check } from "lucide-react";

function CheckCell({
  checked,
  onChange,
  disabled,
  saving,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  saving?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      aria-pressed={checked}
      style={{
        width: 24,
        height: 24,
        borderRadius: 6,
        border: "1.5px solid",
        borderColor: checked ? "#16a34a" : "var(--border)",
        background: checked ? "#16a34a" : "var(--card)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: saving ? 0.5 : disabled ? 0.6 : 1,
        transition: "background 120ms, border-color 120ms",
      }}
    >
      {checked && <Check size={15} color="#fff" strokeWidth={3} />}
    </button>
  );
}

function SystemSettingsPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const allowed = isSysadmin(user);
  const qc = useQueryClient();

  useEffect(() => {
    if (user && !allowed) router.replace("/dashboard");
  }, [user, allowed, router]);

  const { data: roles = [] }   = useQuery<Role[]>({   queryKey: ["roles"],   queryFn: listRoles,   enabled: allowed });
  const { data: modules = [] } = useQuery<Module[]>({ queryKey: ["modules"], queryFn: listModules, enabled: allowed });
  const { data: matrix = [] }  = useQuery<RoleModule[]>({ queryKey: ["matrix"], queryFn: listMatrix, enabled: allowed });

  const [savingKey, setSavingKey] = useState<string | null>(null);

  const grid = useMemo(() => {
    const set = new Set(matrix.map((m) => `${m.roleCode}:${m.moduleCode}`));
    return set;
  }, [matrix]);

  async function toggle(roleCode: string, moduleCode: string, current: boolean) {
    const key = `${roleCode}:${moduleCode}`;
    setSavingKey(key);
    try {
      await setMatrixCell(roleCode, moduleCode, !current);
      await qc.invalidateQueries({ queryKey: ["matrix"] });
    } finally {
      setSavingKey(null);
    }
  }

  if (!user || !allowed) return null;

  return (
    <>
      <Head><title>Системийн тохиргоо</title></Head>

      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--text1)", margin: 0 }}>
          Системийн тохиргоо
        </h1>
        <div style={{ fontSize: 13, color: "var(--text3)", marginTop: 4 }}>
          Эрх бүрт ямар модуль харагдахыг эндээс тохируулна.
        </div>
      </div>

      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          boxShadow: "var(--shadow-card)",
          padding: 16,
          overflowX: "auto",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <th
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--text2)",
                  background: "var(--card2, var(--card))",
                  position: "sticky",
                  left: 0,
                }}
              >
                Модуль
              </th>
              {roles.map((r) => (
                <th
                  key={r.code}
                  style={{
                    textAlign: "center",
                    padding: "12px 14px",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--text2)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {modules.map((m, i) => (
              <tr
                key={m.code}
                style={{
                  borderBottom: i === modules.length - 1 ? "none" : "1px solid var(--border)",
                }}
              >
                <td
                  style={{
                    padding: "10px 14px",
                    fontSize: 13,
                    color: "var(--text1)",
                    background: "var(--card)",
                    position: "sticky",
                    left: 0,
                  }}
                >
                  {m.label}
                </td>
                {roles.map((r) => {
                  const checked = grid.has(`${r.code}:${m.code}`);
                  const key = `${r.code}:${m.code}`;
                  // sysadmin row is locked-on; system-settings column locked off for non-sysadmins
                  const lockedOn  = r.code === "sysadmin";
                  const lockedOff = m.code === "system-settings" && r.code !== "sysadmin";
                  const disabled = lockedOn || lockedOff;
                  return (
                    <td key={r.code} style={{ padding: "10px 14px", textAlign: "center" }}>
                      <CheckCell
                        checked={lockedOn ? true : lockedOff ? false : checked}
                        onChange={() => toggle(r.code, m.code, checked)}
                        disabled={disabled}
                        saving={savingKey === key}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default withAuth(SystemSettingsPage);
