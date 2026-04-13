import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "./auth-store";
import type { ComponentType } from "react";

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  return function AuthGuard(props: P) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const rehydrate = useAuthStore((s) => s.rehydrate);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
      rehydrate();
      setChecked(true);
    }, [rehydrate]);

    useEffect(() => {
      if (checked && !user) {
        router.replace(`/login?next=${encodeURIComponent(router.asPath)}`);
      }
    }, [checked, user, router]);

    if (!checked || !user) return null;

    return <WrappedComponent {...props} />;
  };
}
