import { Download } from "lucide-react";

import { FormMRecord } from "../data/form-m-data";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface FormMTableProps {
  data: FormMRecord[];
}

export function FormMTable({ data }: FormMTableProps) {
  const exportToExcel = () => {
    // Helper function to escape CSV fields
    const escapeCSVField = (field: string | number): string => {
      const str = String(field);

      // Always wrap fields in quotes for better Excel compatibility
      return `"${str.replace(/"/g, '""')}"`;
    };

    const headers = [
      "ID",
      "Application Date",
      "Importer Name",
      "Importer TIN",
      "Goods Description",
      "HS Code",
      "Country of Origin",
      "Invoice Amount",
      "Currency",
      "Exchange Rate",
      "Naira Equivalent",
      "Status",
      "Port of Entry",
      "Bank Name",
    ];

    const csvRows = [
      headers.map(escapeCSVField).join(";"),
      ...data.map((record) =>
        [
          record.id,
          record.applicationDate,
          record.importerName,
          record.importerTin,
          record.goodsDescription,
          record.hsCode,
          record.countryOfOrigin,
          record.invoiceAmount,
          record.currency,
          record.exchangeRate,
          record.nairaEquivalent,
          record.status,
          record.portOfEntry,
          record.bankName,
        ]
          .map(escapeCSVField)
          .join(";"),
      ),
    ];

    // Use \r\n for proper Excel line breaks and add BOM for UTF-8
    const csvContent = "\uFEFF" + csvRows.join("\r\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `form-m-data-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Cleared":
        return "bg-green-100 text-green-800";
      case "Under Review":
        return "bg-yellow-100 text-yellow-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Form M Import Applications</h3>
        <Button className="flex items-center gap-2" onClick={exportToExcel}>
          <Download className="h-4 w-4" />
          Export to Excel
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Application Date</TableHead>
              <TableHead>Importer</TableHead>
              <TableHead>Goods Description</TableHead>
              <TableHead>Country of Origin</TableHead>
              <TableHead>Invoice Amount</TableHead>
              <TableHead>Naira Equivalent</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Port of Entry</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">{record.id}</TableCell>
                <TableCell>
                  {new Date(record.applicationDate).toLocaleDateString()}
                </TableCell>
                <TableCell>{record.importerName}</TableCell>
                <TableCell>{record.goodsDescription}</TableCell>
                <TableCell>{record.countryOfOrigin}</TableCell>
                <TableCell>
                  {record.invoiceAmount.toLocaleString()} {record.currency}
                </TableCell>
                <TableCell>
                  ₦{record.nairaEquivalent.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(record.status)}>
                    {record.status}
                  </Badge>
                </TableCell>
                <TableCell>{record.portOfEntry}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
