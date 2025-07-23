import * as React from "react";

import { tableData } from "../data/table-data";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProductPerformanceTableProps {
  data?: typeof tableData;
  title?: string;
  description?: string;
}

const ProductPerformanceTable: React.FC<ProductPerformanceTableProps> = ({
  data = tableData,
  title = "Product Performance",
  description = "Detailed breakdown of product sales and growth",
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-right"> FX OUT ($)</TableHead>
              <TableHead className="text-right">Growth (%)</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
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
  );
};

export default ProductPerformanceTable;
