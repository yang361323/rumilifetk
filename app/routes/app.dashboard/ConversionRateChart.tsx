// app/app.rumilife/ConversionRateChart.tsx
import { REchartsLine } from "@/components/R";

const conversionData = [
  { date: "2025-12", value: 10.14 },
  { date: "2026-01", value: 9.66 },
  { date: "2026-02", value: 9.89 },
  { date: "2026-03", value: 10.14 },
  { date: "2026-04", value: 10.09 },
  { date: "2026-05", value: 9.89 },
  { date: "2026-06", value: 10.06 },
  { date: "2026-07", value: 9.89 },
  { date: "2026-08", value: 10.05 },
  { date: "2026-09", value: 10.11 },
  { date: "2026-10", value: 10.22 },
  { date: "2026-11", value: 10.37 }
];

export default function ConversionRateChart() {
  return (
    <div className="chart-wrapper">
      <h3>转化率随时间变化</h3>
      <REchartsLine data={conversionData} title="转化率" unit="%" />
    </div>
  );
}
