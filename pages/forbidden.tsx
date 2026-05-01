import Head from "next/head";
import Link from "next/link";
import { ShieldOff } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <>
      <Head><title>403 — Хандах эрхгүй</title></Head>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
        }}
      >
        <ShieldOff size={56} style={{ color: "var(--color-danger)", marginBottom: 16 }} />
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text1)", lineHeight: 1.4, margin: 0 }}>
          Хандах эрхгүй
        </h1>
        <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--text3)", lineHeight: 1.5 }}>
          Энэ хуудсанд хандах зөвшөөрөл байхгүй байна.
        </p>
        <Link
          href="/dashboard"
          style={{
            marginTop: 24,
            fontSize: 13.5,
            fontWeight: 600,
            color: "var(--primary)",
            textDecoration: "none",
          }}
        >
          Дашбоард руу буцах
        </Link>
      </div>
    </>
  );
}
