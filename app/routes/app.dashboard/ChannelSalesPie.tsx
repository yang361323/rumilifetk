// app/app.rumilife/ChannelSalesPie.tsx
import { REchartsPie } from "@/components/R";

const channelData = [
  { name: "Online Store", value: 2752089.22, color: "#13ACF0" },
  { name: "POS", value: 9173630.74, color: "#FFB347" },
  { name: "Facebook", value: 550417.84, color: "#4CAF50" },
  { name: "Instagram", value: 366945.23, color: "#9C27B0" },
  { name: "TikTok", value: 5504178.44, color: "#FF5722" },
];

export default function ChannelSalesPie() {
  return (
    <div className="chart-wrapper">
      <h3>销售渠道</h3>
      <REchartsPie data={channelData} title="销售渠道" />
    </div>
  );
}
