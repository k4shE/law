import Head from "next/head";
import Link from "next/link";
import { ShieldOff } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <>
      <Head><title>403 — Хандах эрхгүй</title></Head>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <ShieldOff className="w-14 h-14 text-red-400 mb-4" />
        <h1 className="text-2xl font-semibold text-gray-900">Хандах эрхгүй</h1>
        <p className="mt-2 text-sm text-gray-500">
          Энэ хуудсанд хандах зөвшөөрөл байхгүй байна.
        </p>
        <Link href="/dashboard" className="mt-6 text-sm text-blue-600 hover:underline">
          Дашбоард руу буцах
        </Link>
      </div>
    </>
  );
}
