import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "./auth-store";
import type { ComponentType } from "react";

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  return function AuthGuard(props: P) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);

    useEffect(() => {
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(router.asPath)}`);
      }
    }, [user, router]);

    if (!user) return null;

    return <WrappedComponent {...props} />;
  };
}
