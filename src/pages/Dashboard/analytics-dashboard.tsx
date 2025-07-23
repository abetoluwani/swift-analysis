import * as React from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import DashboardLayout from "@/layouts/dashboard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Sample data for Revenue Distribution pie chart
const revenueData = [
  { name: "Product Sales", value: 45, color: "#3b82f6" },
  { name: "Services", value: 30, color: "#10b981" },
  { name: "Subscriptions", value: 15, color: "#6366f1" },
  { name: "Other", value: 10, color: "#f59e0b" },
];

// Sample data for Customer Demographics pie chart
const customerData = [
  { name: "Enterprise", value: 35, color: "#3b82f6" },
  { name: "SMB", value: 40, color: "#10b981" },
  { name: "Consumer", value: 25, color: "#6366f1" },
];

// Sample data for Regional Performance pie chart
const regionData = [
  { name: "North America", value: 40, color: "#3b82f6" },
  { name: "Europe", value: 25, color: "#10b981" },
  { name: "Asia Pacific", value: 20, color: "#6366f1" },
  { name: "Latin America", value: 10, color: "#f59e0b" },
  { name: "Africa", value: 5, color: "#8b5cf6" },
];

// Sample data for Market Segment pie chart
const segmentData = [
  { name: "Finance", value: 30, color: "#3b82f6" },
  { name: "Healthcare", value: 25, color: "#10b981" },
  { name: "Technology", value: 20, color: "#6366f1" },
  { name: "Retail", value: 15, color: "#f59e0b" },
  { name: "Manufacturing", value: 10, color: "#8b5cf6" },
];

// Sample data for the table
const tableData = [
  {
    id: 1,
    product: "Product A",
    sales: 324500,
    growth: 12.5,
    region: "North America",
    status: "Active",
  },
  {
    id: 2,
    product: "Product B",
    sales: 256300,
    growth: -2.3,
    region: "Europe",
    status: "Active",
  },
  {
    id: 3,
    product: "Product C",
    sales: 198700,
    growth: 5.8,
    region: "Asia Pacific",
    status: "Active",
  },
  {
    id: 4,
    product: "Product D",
    sales: 187400,
    growth: 9.1,
    region: "North America",
    status: "Active",
  },
  {
    id: 5,
    product: "Product E",
    sales: 145200,
    growth: 3.7,
    region: "Europe",
    status: "Active",
  },
  {
    id: 6,
    product: "Product F",
    sales: 132800,
    growth: -1.5,
    region: "Latin America",
    status: "Inactive",
  },
  {
    id: 7,
    product: "Product G",
    sales: 97600,
    growth: 7.2,
    region: "Africa",
    status: "Active",
  },
  {
    id: 8,
    product: "Product H",
    sales: 85300,
    growth: -0.8,
    region: "Asia Pacific",
    status: "Inactive",
  },
];

// Chart configs
const chartConfig = {
  revenue: { label: "Revenue" },
  customer: { label: "Customers" },
  region: { label: "Region" },
  segment: { label: "Segment" },
} satisfies ChartConfig;

// Pie Chart Component types
interface PieChartCardProps {
  colorKey?: string;
  data: Array<Record<string, any>>;
  dataKey?: string;
  description: string;
  innerRadius?: number;
  nameKey?: string;
  outerRadius?: number;
  paddingAngle?: number;
  title: string;
}

// Pie Chart Component for reuse
const PieChartCard: React.FC<PieChartCardProps> = ({
  colorKey = "color",
  data,
  dataKey = "value",
  description,
  innerRadius = 0,
  nameKey = "name",
  outerRadius = 80,
  paddingAngle = 0,
  title,
}) => {
  return (
    <Card className="@container/chart">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          className="aspect-square h-[250px]"
          config={chartConfig}
        >
          <ResponsiveContainer height="100%" width="100%">
            <PieChart>
              <Pie
                cx="50%"
                cy="50%"
                data={data}
                dataKey={dataKey}
                innerRadius={innerRadius}
                labelLine={false}
                nameKey={nameKey}
                outerRadius={outerRadius}
                paddingAngle={paddingAngle}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry[colorKey]} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltipContent />} />
              <Legend
                align="center"
                layout="horizontal"
                verticalAlign="bottom"
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default function AnalyticsDashboard() {
  return (
    <DashboardLayout>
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
            title="Revenue Distribution"
          />

          <PieChartCard
            data={customerData}
            description="Distribution by customer type"
            title="Customer Segments"
          />

          <PieChartCard
            data={regionData}
            description="Sales by geographic region"
            innerRadius={30}
            outerRadius={70}
            paddingAngle={2}
            title="Regional Performance"
          />

          <PieChartCard
            data={segmentData}
            description="Sales by industry vertical"
            innerRadius={30}
            outerRadius={70}
            paddingAngle={2}
            title="Market Segments"
          />
        </div>

        {/* Table Section */}
        <Card>
          <CardHeader>
            <CardTitle>Product Performance</CardTitle>
            <CardDescription>
              Detailed breakdown of product sales and growth
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Sales ($)</TableHead>
                  <TableHead className="text-right">Growth (%)</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">{row.product}</TableCell>
                    <TableCell className="text-right">
                      {row.sales.toLocaleString()}
                    </TableCell>
                    <TableCell
                      className={`text-right ${row.growth >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {row.growth > 0 ? "+" : ""}
                      {row.growth}%
                    </TableCell>
                    <TableCell>{row.region}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          row.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {row.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
