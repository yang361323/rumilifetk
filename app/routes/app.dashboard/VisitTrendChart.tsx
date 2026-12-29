// app/app.rumilife/VisitTrendChart.tsx
import { REchartsLine } from "@/components/R";

const visitData = [
  { date: "2025-12", value: 715112 },
  { date: "2026-01", value: 498081 },
  { date: "2026-02", value: 458339 },
  { date: "2026-03", value: 572636 },
  { date: "2026-04", value: 621972 },
  { date: "2026-05", value: 678918 },
  { date: "2026-06", value: 704412 },
  { date: "2026-07", value: 740336 },
  { date: "2026-08", value: 698348 },
  { date: "2026-09", value: 755951 },
  { date: "2026-10", value: 854360 },
  { date: "2026-11", value: 1021367 }
];

export default function VisitTrendChart() {
  return (
    <div className="chart-wrapper">
      <h3>访问随时间变化</h3>
      <REchartsLine data={visitData} title="访问量" unit="" />
    </div>
  );
}
