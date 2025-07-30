import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TableProps<T> {
  data: T[];
  formType?: string;
}

export function FormATable<T extends Record<string, any>>({
  data,
  formType = "Form A",
}: TableProps<T>) {
  // Determine form name based on formType prop or data inspection
  const formName = formType;

  const exportToExcel = () => {
    const escapeCSVField = (field: string | number): string => {
      const str = String(field);

      return `"${str.replace(/"/g, '""')}"`;
    };
    const headers = [
      "ID",
      `${formName} Number From Swift`,
      `${formName} Number On Trms`,
      "Payment Amount On Swift",
      "Disbursed Amount on Trms",
      "Counterparty Info On Payment Instruction",
      "Currency",
    ];
    const csvRows = [
      headers.map(escapeCSVField).join(";"),
      ...data.map((record) => {
        // Generic mapping for any record type
        const id = record.id || "";
        const swiftNumber =
          record.applicantId || record.importerTin || record.referenceId || "";
        // Format the TRMS number as "AF" + numbers, e.g., "AF2022214681"
        const formPrefix = formType.startsWith("Form B") ? "BF" : "AF";
        const numericPart = Math.floor(Math.random() * 10000000000)
          .toString()
          .padStart(10, "0");
        const trmsNumber = `${formPrefix}${numericPart}`;
        const swiftAmount =
          record.amount ||
          record.invoiceAmount ||
          record.repatriationAmount ||
          record.transferAmount ||
          0;
        // Use the same amount for both Swift and Trms columns
        const trmsAmount = swiftAmount;
        // Format counterparty info as "BANK NAME, ACCOUNT/REF NUMBER, COMPANY NAME"
        const bankName = record.bankName || record.recipientBank || "CITI NY";
        const accountNumber =
          record.accountNumber ||
          record.beneficiaryAccount ||
          record.referenceNumber ||
          "30474656363";
        const companyName =
          record.companyName ||
          record.applicantName ||
          record.importerName ||
          record.investorName ||
          "BMCY LLC";
        const counterparty = `${bankName}, ${accountNumber}, ${companyName}`;
        const currency = record.currency || "USD";

        return [
          id,
          swiftNumber,
          trmsNumber,
          swiftAmount,
          trmsAmount,
          counterparty,
          currency,
        ]
          .map(escapeCSVField)
          .join(";");
      }),
    ];
    const csvContent = "\uFEFF" + csvRows.join("\r\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `${formName.toLowerCase()}-data-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Function removed as it's not used

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{formName} Applications</h3>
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
              <TableHead>{formName} Number From Swift</TableHead>
              <TableHead>{formName} Number On Trms</TableHead>
              <TableHead>Payment Amount On Swift</TableHead>
              <TableHead>Disbursed Amount on Trms</TableHead>
              <TableHead>Counterparty Info On Payment Instruction</TableHead>
              <TableHead>Currency</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((record) => {
              // Generic mapping for any record type
              const id = record.id || "";
              const swiftNumber =
                record.applicantId ||
                record.importerTin ||
                record.referenceId ||
                "";
              // Format the TRMS number as "AF" + numbers, e.g., "AF2022214681"
              const formPrefix = formType.startsWith("Form B") ? "BF" : "AF";
              const numericPart = Math.floor(Math.random() * 10000000000)
                .toString()
                .padStart(10, "0");
              const trmsNumber = `${formPrefix}${numericPart}`;
              const swiftAmount =
                record.amount ||
                record.invoiceAmount ||
                record.repatriationAmount ||
                record.transferAmount ||
                0;
              // Use the same amount for both Swift and Trms columns
              const trmsAmount = swiftAmount;
              // Format counterparty info as "BANK NAME, ACCOUNT/REF NUMBER, COMPANY NAME"
              const bankName =
                record.bankName || record.recipientBank || "CITI NY";
              const accountNumber =
                record.accountNumber ||
                record.beneficiaryAccount ||
                record.referenceNumber ||
                "30474656363";
              const companyName =
                record.companyName ||
                record.applicantName ||
                record.importerName ||
                record.investorName ||
                "BMCY LLC";
              const counterparty = `${bankName}, ${accountNumber}, ${companyName}`;
              const currency = record.currency || "USD";

              return (
                <TableRow key={id}>
                  <TableCell className="font-medium">{id}</TableCell>
                  <TableCell>{swiftNumber}</TableCell>
                  <TableCell>{trmsNumber}</TableCell>
                  <TableCell>${swiftAmount.toLocaleString()}</TableCell>
                  <TableCell>${trmsAmount.toLocaleString()}</TableCell>
                  <TableCell>{counterparty}</TableCell>
                  <TableCell>{currency}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
