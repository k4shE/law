import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "./auth-store";
import { getMyPermissions } from "./services/permission.service";
import type { ComponentType } from "react";

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  return function AuthGuard(props: P) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const setUser = useAuthStore((s) => s.setUser);
    const rehydrate = useAuthStore((s) => s.rehydrate);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
      rehydrate();
      setChecked(true);
    }, [rehydrate]);

    useEffect(() => {
      if (!checked || !user) return;
      // sync fresh permissions in case the matrix was changed in another session
      getMyPermissions()
        .then((p) => setUser({ ...user, ...p }))
        .catch(() => {});
      // intentionally only on first mount per page
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [checked]);

    useEffect(() => {
      if (checked && !user) {
        router.replace(`/login?next=${encodeURIComponent(router.asPath)}`);
      }
    }, [checked, user, router]);

    if (!checked || !user) return null;

    return <WrappedComponent {...props} />;
  };
}
