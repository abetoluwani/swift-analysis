import { Download } from "lucide-react";

import { CapitalRepatriationRecord } from "../data/capital-repatriation-data";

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

interface CapitalRepatriationTableProps {
  data: CapitalRepatriationRecord[];
}

export function CapitalRepatriationTable({
  data,
}: CapitalRepatriationTableProps) {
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
      "Investor Name",
      "Investor Type",
      "Investment Type",
      "Original Investment Amount",
      "Repatriation Amount",
      "Currency",
      "Exchange Rate",
      "Naira Equivalent",
      "Status",
      "Approval Date",
      "Bank Name",
      "Beneficiary Account",
    ];

    const csvRows = [
      headers.map(escapeCSVField).join(";"),
      ...data.map((record) =>
        [
          record.id,
          record.applicationDate,
          record.investorName,
          record.investorType,
          record.investmentType,
          record.originalInvestmentAmount,
          record.repatriationAmount,
          record.currency,
          record.exchangeRate,
          record.nairaEquivalent,
          record.status,
          record.approvalDate || "N/A",
          record.bankName,
          record.beneficiaryAccount,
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
    a.download = `capital-repatriation-data-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Processing":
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
        <h3 className="text-lg font-semibold">
          Capital Repatriation Applications
        </h3>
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
              <TableHead>Investor Name</TableHead>
              <TableHead>Investor Type</TableHead>
              <TableHead>Investment Type</TableHead>
              <TableHead>Repatriation Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Bank</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">{record.id}</TableCell>
                <TableCell>
                  {new Date(record.applicationDate).toLocaleDateString()}
                </TableCell>
                <TableCell>{record.investorName}</TableCell>
                <TableCell>
                  <Badge variant="outline">{record.investorType}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{record.investmentType}</Badge>
                </TableCell>
                <TableCell>
                  {record.repatriationAmount.toLocaleString()} {record.currency}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(record.status)}>
                    {record.status}
                  </Badge>
                </TableCell>
                <TableCell>{record.bankName}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
