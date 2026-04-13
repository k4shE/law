import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";

export default function CallbackPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  useEffect(() => {
    // Exchange the auth code/token from the query string, then redirect.
    const { token } = router.query;
    if (typeof token === "string") {
      // In production, validate and decode the token here.
      setAuth(
        { id: "1", username: "user", fullName: "Хэрэглэгч", role: "inspector", organizationId: "1" },
        token
      );
      router.replace("/dashboard");
    }
  }, [router, setAuth]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-sm text-gray-500">Нэвтэрч байна...</p>
    </div>
  );
}
