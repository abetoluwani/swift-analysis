import * as React from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { chartConfig } from "../data/chart-data";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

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

export default PieChartCard;
