import Head from "next/head";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function LoggedOutPage() {
  return (
    <>
      <Head><title>Гарсан — ХЗДХЯ Хяналт шалгалт</title></Head>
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
        <LogOut size={56} style={{ color: "var(--text3)", marginBottom: 16 }} />
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text1)", lineHeight: 1.4, margin: 0 }}>
          Системээс гарсан
        </h1>
        <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--text3)", lineHeight: 1.5 }}>
          Та системээс гарлаа. Дахин нэвтэрнэ үү.
        </p>
        <Link
          href="/login"
          style={{
            marginTop: 24,
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "var(--primary)",
            color: "#fff",
            fontSize: 13.5,
            fontWeight: 600,
            borderRadius: 8,
            textDecoration: "none",
            transition: "background-color 100ms",
          }}
        >
          Нэвтрэх
        </Link>
      </div>
    </>
  );
}
