import { formatMoney } from "@/lib/utils";

interface StepViolation {
  id: string;
  offenderName: string;
  summary: string;
  amount: number;
  violatedLaw: string;
}

interface StepViolationsProps {
  violations: StepViolation[];
  totalAmount: number;
}

export default function StepViolations({ violations, totalAmount }: StepViolationsProps) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Холбогдогч</th>
              <th className="px-4 py-3 text-left">Зөрчлийн агуулга</th>
              <th className="px-4 py-3 text-left">Мөнгөн дүн</th>
              <th className="px-4 py-3 text-left">Зөрчигдсэн хууль</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {violations.map((v) => (
              <tr key={v.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900">{v.offenderName}</td>
                <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{v.summary}</td>
                <td className="px-4 py-3 text-red-600 font-medium">{formatMoney(v.amount)}</td>
                <td className="px-4 py-3 text-gray-600">{v.violatedLaw}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-semibold text-sm">
              <td colSpan={2} className="px-4 py-3 text-gray-700">Нийт дүн</td>
              <td className="px-4 py-3 text-red-600">{formatMoney(totalAmount)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      {violations.length === 0 && (
        <p className="py-12 text-center text-sm text-gray-500">Зөрчил илрээгүй</p>
      )}
    </div>
  );
}
