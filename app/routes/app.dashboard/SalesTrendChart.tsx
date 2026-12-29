// app/app.rumilife/SalesTrendChart.tsx
import { REchartsLine } from "@/components/R";

const salesData = [
  { date: "2025-12", value: 1642735.92 },
  { date: "2026-01", value: 1203572.46 },
  { date: "2026-02", value: 1136824.71 },
  { date: "2026-03", value: 1297364.28 },
  { date: "2026-04", value: 1386247.53 },
  { date: "2026-05", value: 1497352.64 },
  { date: "2026-06", value: 1548273.19 },
  { date: "2026-07", value: 1609437.82 },
  { date: "2026-08", value: 1567283.45 },
  { date: "2026-09", value: 1624835.77 },
  { date: "2026-10", value: 1743628.91 },
  { date: "2026-11", value: 2039704.79 }
];

const total = salesData.reduce((acc, cur) => acc + cur.value, 0).toFixed(2);

export default function SalesTrendChart() {
  return (
    <div className="chart-wrapper">
      <h3 style={{ marginBottom: "0px" }}>总销售额</h3>
      {/* <h4 style={{ marginBottom: "0px" }}>US${total}</h4> */}
      <REchartsLine data={salesData} title="总销售额" unit="US$" />
    </div>
  );
}
