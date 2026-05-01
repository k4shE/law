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

const TD: React.CSSProperties = {
  padding: "12px 16px",
  fontSize: 13.5,
  lineHeight: 1.4,
};

export default function StepViolations({ violations, totalAmount }: StepViolationsProps) {
  return (
    <div>
      <div style={{ overflowX: "auto" }}>
        <table className="striped-table">
          <thead>
            <tr>
              <th>Холбогдогч</th>
              <th>Зөрчлийн агуулга</th>
              <th>Мөнгөн дүн</th>
              <th>Зөрчигдсөн хууль</th>
            </tr>
          </thead>
          <tbody>
            {violations.map((v) => (
              <tr key={v.id}>
                <td style={{ ...TD, color: "var(--text1)" }}>{v.offenderName}</td>
                <td style={{ ...TD, color: "var(--text2)", maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {v.summary}
                </td>
                <td style={{ ...TD, color: "var(--color-danger)" }}>{formatMoney(v.amount)}</td>
                <td style={{ ...TD, color: "var(--text2)" }}>{v.violatedLaw}</td>
              </tr>
            ))}
          </tbody>
          {violations.length > 0 && (
            <tfoot>
              <tr>
                <td colSpan={2} style={{ ...TD, color: "var(--text1)" }}>Нийт дүн</td>
                <td style={{ ...TD, color: "var(--color-danger)" }}>{formatMoney(totalAmount)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {violations.length === 0 && (
        <p style={{ padding: "48px 0", textAlign: "center", fontSize: 13.5, color: "var(--text3)", lineHeight: 1.5, margin: 0 }}>
          Зөрчил илрээгүй
        </p>
      )}
    </div>
  );
}
