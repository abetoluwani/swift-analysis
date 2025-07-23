import { Download } from "lucide-react";

import { FormARecord } from "../data/form-a-data";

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

interface FormATableProps {
  data: FormARecord[];
}

export function FormATable({ data }: FormATableProps) {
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
      "Applicant Name",
      "Applicant ID",
      "Travel Type",
      "Destination",
      "Amount (USD)",
      "Purpose",
      "Status",
      "Approved Date",
      "Bank Name",
      "Account Number",
    ];

    const csvRows = [
      headers.map(escapeCSVField).join(";"),
      ...data.map((record) =>
        [
          record.id,
          record.applicationDate,
          record.applicantName,
          record.applicantId,
          record.travelType,
          record.destination,
          record.amount,
          record.purpose,
          record.status,
          record.approvedDate || "N/A",
          record.bankName,
          record.accountNumber,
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
    a.download = `form-a-data-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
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
        <h3 className="text-lg font-semibold">Form A Applications</h3>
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
              <TableHead>Travel Type</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Amount (USD)</TableHead>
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
                  <Badge variant="outline">{record.travelType}</Badge>
                </TableCell>
                <TableCell>{record.destination}</TableCell>
                <TableCell>${record.amount.toLocaleString()}</TableCell>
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
