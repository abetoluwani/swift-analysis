import * as React from "react";

import {
  customerData,
  regionData,
  revenueData,
  segmentData,
} from "../data/chart-data";

import PieChartCard from "./PieChartCard";
import ProductPerformanceTable from "./ProductPerformanceTable";

const AnalyticsDashboardContent: React.FC = () => {
  return (
    <div className="flex flex-col p-8 space-y-8">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold tracking-tight">
          Analytics Dashboard
        </h1>
        <p className="text-muted-foreground">
          Business performance metrics and key indicators
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <PieChartCard
          data={revenueData}
          description="Breakdown by revenue source"
          title="FX OUT FLOWS BY VOLUME"
        />

        <PieChartCard
          data={customerData}
          description="Distribution by customer type"
          title="FX OUT FLOWS BY VALUE"
        />

        <PieChartCard
          data={regionData}
          description="Sales by geographic region"
          innerRadius={30}
          outerRadius={70}
          paddingAngle={2}
          title="FX OUT FLOWS BY REGION"
        />

        <PieChartCard
          data={segmentData}
          description="Sales by industry vertical"
          innerRadius={30}
          outerRadius={70}
          paddingAngle={2}
          title="FX OUT FLOWS BY SEGMENT"
        />
      </div>

      {/* Table Section */}
      <ProductPerformanceTable />
    </div>
  );
};

export default AnalyticsDashboardContent;
