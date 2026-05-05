import Head from "next/head";
import Forbidden from "@/components/common/Forbidden";

export default function ForbiddenPage() {
  return (
    <>
      <Head><title>403 — Хандах эрхгүй</title></Head>
      <Forbidden />
    </>
  );
}
