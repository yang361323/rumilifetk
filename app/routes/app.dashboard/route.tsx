// routes/dashboard.tsx
import { LinksFunction } from "react-router";
import DashboardCard from "./DashboardCard";
import SalesTrendChart from "./SalesTrendChart";
import SalesBreakdown from "./SalesBreakdown";
import ChannelSalesPie from "./ChannelSalesPie";
import AvgOrderValueChart from "./AvgOrderValueChart";
import ProductSalesRank from "./ProductSalesRank";
import VisitTrendChart from "./VisitTrendChart";
import ConversionRateChart from "./ConversionRateChart";
import ConversionFunnel from "./ConversionFunnel";
import stylesheet from "./styles.css?url";
import { RDateRangeField } from "@/components/R";

interface dashboardProps {
  date: string;
  value: number;
}

export const links: LinksFunction = () => {
  return [{rel: "stylesheet", href: stylesheet}]
}

const grossSalesTrend: dashboardProps[] = [
  // { date: "2025-12", value: 1489226.54 },
  // { date: "2026-01", value: 1245678.23 },
  // { date: "2026-02", value: 1189234.66 },
  // { date: "2026-03", value: 1456789.52 },
  // { date: "2026-04", value: 1523456.28 },
  // { date: "2026-05", value: 1678901.98 },
  // { date: "2026-06", value: 1734567.56 },
  // { date: "2026-07", value: 1823456.44 },
  // { date: "2026-08", value: 1756789.56 },
  // { date: "2026-09", value: 1645678.82 },
  // { date: "2026-10", value: 1589012.43 },
  // { date: "2026-11", value: 1634567.95 },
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

const returningCustomerTrend: dashboardProps[] = [
  { date: "2025-12", value: 12.3 },
  { date: "2026-01", value: 14.6 },
  { date: "2026-02", value: 14.9 },
  { date: "2026-03", value: 13.7 },
  { date: "2026-04", value: 13.1 },
  { date: "2026-05", value: 12.6 },
  { date: "2026-06", value: 12.1 },
  { date: "2026-07", value: 11.8 },
  { date: "2026-08", value: 12.5 },
  { date: "2026-09", value: 11.4 },
  { date: "2026-10", value: 10.5 },
  { date: "2026-11", value: 10.2 }
];

const shippedOrdersTrend: dashboardProps[] = [
  { date: "2025-12", value: 16635 },
  { date: "2026-01", value: 13197 },
  { date: "2026-02", value: 12681 },
  { date: "2026-03", value: 13890 },
  { date: "2026-04", value: 14574 },
  { date: "2026-05", value: 15381 },
  { date: "2026-06", value: 15754 },
  { date: "2026-07", value: 16143 },
  { date: "2026-08", value: 16585 },
  { date: "2026-09", value: 16371 },
  { date: "2026-10", value: 16326 },
  { date: "2026-11", value: 18610 }
];

const CancelledOrderTrend: dashboardProps[] = [
  { date: "2025-12", value: 160 },
  { date: "2026-01", value: 106 },
  { date: "2026-02", value: 101 },
  { date: "2026-03", value: 132 },
  { date: "2026-04", value: 146 },
  { date: "2026-05", value: 154 },
  { date: "2026-06", value: 165 },
  { date: "2026-07", value: 169 },
  { date: "2026-08", value: 166 },
  { date: "2026-09", value: 172 },
  { date: "2026-10", value: 196 },
  { date: "2026-11", value: 223 }
];
export default function Dashboard() {
  function sumTotal(arr: dashboardProps[]) {
    return arr.reduce((acc, cur) => acc + cur.value, 0);
  }

  return (
    <div className="dashboard">
      <RDateRangeField startDate="2025-12-01" endDate="2026-11-30" style={{marginBottom: '10px'}} />

      {/* 第一行：四个卡片 */}
      <div className="row row-1">
        <DashboardCard title="销售额" value={`US$ ${sumTotal(grossSalesTrend)}`} trendData={grossSalesTrend} />
        <DashboardCard title="回头客率" value="5.95%" trendData={returningCustomerTrend} unit="%" />
        <DashboardCard title="已发货订单" value={sumTotal(shippedOrdersTrend)} trendData={shippedOrdersTrend} />
        <DashboardCard title="已取消订单" value={sumTotal(CancelledOrderTrend)} trendData={CancelledOrderTrend} />
      </div>

      {/* 第二行：左侧大图 + 右侧细分 */}
      <div className="row row-2">
        <div className="col col-2">
          <SalesTrendChart />
        </div>
        <div className="col col-1">
          <SalesBreakdown />
        </div>
      </div>

      {/* 第三行：三个等宽块 */}
      <div className="row row-3">
        <div className="col col-1">
          <ChannelSalesPie />
        </div>
        <div className="col col-1">
          <AvgOrderValueChart />
        </div>
        <div className="col col-1">
          <ProductSalesRank />
        </div>
      </div>

      {/* 第四行：三个等宽块 */}
      <div className="row row-4">
        <div className="col col-1">
          <VisitTrendChart />
        </div>
        <div className="col col-1">
          <ConversionRateChart />
        </div>
        <div className="col col-1">
          <ConversionFunnel />
        </div>
      </div>
    </div>
  );
}