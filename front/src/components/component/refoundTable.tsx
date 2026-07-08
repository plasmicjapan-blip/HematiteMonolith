import { useState } from "react";

type RefundItem = {
  purchase_date: string;
  validity_months: number | string;
  validity_period: {
    start_date: string;
    end_date: string;
  };
  commuter_pass_price: number | string;
  refund_date: string;
  refund_amount: number | string;
  is_certain: boolean;
  charge: number | string;
  sections: any[];
};

export default function RefundTable({
  item,
  onChange,
}: {
  item: RefundItem;
  onChange?: (updated: RefundItem) => void;
}) {
  const [data, setData] = useState(item);

  const update = (key: keyof RefundItem, value: any) => {
    const updated = { ...data, [key]: value };
    setData(updated);
    onChange?.(updated);
  };

  const refund = Number(data.refund_amount);
  const charge = Number(data.charge);
  const finalRefund = refund - charge;

  return (
    <>
      <h3>定期券情報</h3>
      <table border={1} cellPadding={8}>
        <tbody>
          <tr>
            <th>購入日</th>
            <td>
              <input
                type="date"
                value={data.purchase_date}
                onChange={(e) => update("purchase_date", e.target.value)}
              />
            </td>
          </tr>

          <tr>
            <th>有効期間</th>
            <td>
              <input
                type="date"
                value={data.validity_period.start_date}
                onChange={(e) =>
                  update("validity_period", {
                    ...data.validity_period,
                    start_date: e.target.value,
                  })
                }
              />
              〜
              <input
                type="date"
                value={data.validity_period.end_date}
                onChange={(e) =>
                  update("validity_period", {
                    ...data.validity_period,
                    end_date: e.target.value,
                  })
                }
              />
            </td>
          </tr>

          <tr>
            <th>定期券価格</th>
            <td>
              <input
                type="number"
                value={data.commuter_pass_price}
                onChange={(e) =>
                  update("commuter_pass_price", Number(e.target.value))
                }
              />
              円
            </td>
          </tr>
        </tbody>
      </table>

      <h3>払い戻し計算</h3>
      <table border={1} cellPadding={8}>
        <tbody>
          <tr>
            <th>払戻額</th>
            <td>
              <input
                type="number"
                value={data.refund_amount}
                onChange={(e) =>
                  update("refund_amount", Number(e.target.value))
                }
              />
              円
            </td>
          </tr>

          <tr>
            <th>手数料</th>
            <td>
              <input
                type="number"
                value={data.charge}
                onChange={(e) => update("charge", Number(e.target.value))}
              />
              円
            </td>
          </tr>

          <tr>
            <th>最終返金額</th>
            <td>
              <b>{finalRefund.toLocaleString()} 円</b>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}