import Head from "next/head";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function LoggedOutPage() {
  return (
    <>
      <Head><title>Гарсан — ХЗДХЯ Хяналт шалгалт</title></Head>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <LogOut className="w-14 h-14 text-gray-400 mb-4" />
        <h1 className="text-2xl font-semibold text-gray-900">Системээс гарсан</h1>
        <p className="mt-2 text-sm text-gray-500">
          Та системээс гарлаа. Дахин нэвтэрнэ үү.
        </p>
        <Link
          href="/login"
          className="mt-6 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
        >
          Нэвтрэх
        </Link>
      </div>
    </>
  );
}
