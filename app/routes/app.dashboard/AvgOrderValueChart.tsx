// app/app.rumilife/AvgOrderValueChart.tsx
import { REchartsLine } from "@/components/R";

const avgOrderData = [
  { date: "2025-12", value: 98.75 },
  { date: "2026-01", value: 91.20 },
  { date: "2026-02", value: 89.65 },
  { date: "2026-03", value: 93.40 },
  { date: "2026-04", value: 95.12 },
  { date: "2026-05", value: 97.35 },
  { date: "2026-06", value: 98.28 },
  { date: "2026-07", value: 99.70 },
  { date: "2026-08", value: 94.50 },
  { date: "2026-09", value: 99.25 },
  { date: "2026-10", value: 106.80 },
  { date: "2026-11", value: 109.60 }
];

export default function AvgOrderValueChart() {
  return (
    <div className="chart-wrapper">
      <h3>平均订单金额随时间变化</h3>
      <REchartsLine data={avgOrderData} title="平均订单金额" unit="US$" />
    </div>
  );
}
