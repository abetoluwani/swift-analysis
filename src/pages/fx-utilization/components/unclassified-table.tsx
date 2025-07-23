import { Download } from "lucide-react";

import { UnclassifiedRecord } from "../data/unclassified-data";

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

interface UnclassifiedTableProps {
  data: UnclassifiedRecord[];
}

export function UnclassifiedTable({ data }: UnclassifiedTableProps) {
  const exportToExcel = () => {
    // Helper function to escape CSV fields
    const escapeCSVField = (field: string | number): string => {
      const str = String(field);

      // Escape quotes and wrap in quotes
      return `"${str.replace(/"/g, '""')}"`;
    };

    const headers = [
      "ID",
      "Application Date",
      "Applicant Name",
      "Transaction Type",
      "Description",
      "Amount",
      "Currency",
      "Exchange Rate",
      "Naira Equivalent",
      "Status",
      "Bank Name",
      "Account Number",
      "Purpose",
    ];

    const csvRows = [
      headers.map((header) => escapeCSVField(header)).join(";"),
      ...data.map((record) =>
        [
          record.id,
          record.applicationDate,
          record.applicantName,
          record.transactionType,
          record.description,
          record.amount,
          record.currency,
          record.exchangeRate,
          record.nairaEquivalent,
          record.status,
          record.bankName,
          record.accountNumber,
          record.purpose,
        ]
          .map((field) => escapeCSVField(field))
          .join(";"),
      ),
    ];

    // Use semicolon as delimiter for better Excel compatibility
    // Add BOM for UTF-8 and use \r\n line endings
    const csvContent = "\uFEFF" + csvRows.join("\r\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `unclassified_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Pending":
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
        <h3 className="text-lg font-semibold">Unclassified Transactions</h3>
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
              <TableHead>Applicant Name</TableHead>
              <TableHead>Transaction Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Purpose</TableHead>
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
                <TableCell>{record.applicantName}</TableCell>
                <TableCell>
                  <Badge variant="outline">{record.transactionType}</Badge>
                </TableCell>
                <TableCell>{record.description}</TableCell>
                <TableCell>
                  {record.amount.toLocaleString()} {record.currency}
                </TableCell>
                <TableCell>{record.purpose}</TableCell>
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
