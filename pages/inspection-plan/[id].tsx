import Head from "next/head";
import { useRouter } from "next/router";
import { withAuth } from "@/lib/with-auth";
import ListHeader from "@/components/common/ListHeader";

function InspectionPlanDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <>
      <Head><title>Төлөвлөгөө #{id}</title></Head>
      <ListHeader title={`Төлөвлөгөө #${id}`} />
      <div className="bg-white rounded-lg border border-gray-200 p-6 text-sm text-gray-500">
        Мэдээлэл ачааллаж байна...
      </div>
    </>
  );
}

export default withAuth(InspectionPlanDetailPage);
