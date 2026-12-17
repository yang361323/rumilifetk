// app/app.rumilife/AvgOrderValueChart.tsx
import { REchartsLine } from "@/components/R";

const avgOrderData = [
  { date: "2025-12", value: 52.8 },
  { date: "2026-01", value: 44.75 },
  { date: "2026-02", value: 46.15 },
  { date: "2026-03", value: 43.8 },
  { date: "2026-04", value: 45.6 },
  { date: "2026-05", value: 47.4 },
  { date: "2026-06", value: 48.25 },
  { date: "2026-07", value: 49.1 },
  { date: "2026-08", value: 47.85 },
  { date: "2026-09", value: 46.7 },
  { date: "2026-10", value: 48.55 },
  { date: "2026-11", value: 51.15 },
];

export default function AvgOrderValueChart() {
  return (
    <div className="chart-wrapper">
      <h3>平均订单金额随时间变化</h3>
      <REchartsLine data={avgOrderData} title="平均订单金额" unit="US$" />
    </div>
  );
}
