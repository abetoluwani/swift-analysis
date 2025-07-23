import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  FileText,
  User,
  Search,
  Filter,
} from "lucide-react";

import { FormATable } from "./fx-utilization/components/form-a-table";
import { FormMTable } from "./fx-utilization/components/form-m-table";
import { CapitalRepatriationTable } from "./fx-utilization/components/capital-repatriation-table";
import { UnclassifiedTable } from "./fx-utilization/components/unclassified-table";
import { formAData } from "./fx-utilization/data/form-a-data";
import { formMData } from "./fx-utilization/data/form-m-data";
import { capitalRepatriationData } from "./fx-utilization/data/capital-repatriation-data";
import { unclassifiedData } from "./fx-utilization/data/unclassified-data";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FormData {
  id: string;
  name: string;
  description: string;
  volume: number;
  value: number;
  status: "Active" | "Pending" | "Completed";
  lastUpdated: string;
  applications: number;
  approvalRate: number;
}

const formsData: FormData[] = [
  {
    id: "form-a",
    name: "Form A",
    description:
      "Application for Personal Travel Allowance (PTA) and Business Travel Allowance (BTA)",
    volume: 20,
    value: 20000,
    status: "Active",
    lastUpdated: "2024-01-15",
    applications: 156,
    approvalRate: 89,
  },
  {
    id: "form-m",
    name: "Form M",
    description: "Import duty payment form for goods and services",
    volume: 30,
    value: 5600000,
    status: "Active",
    lastUpdated: "2024-01-14",
    applications: 234,
    approvalRate: 94,
  },
  {
    id: "capital-repatriation",
    name: "Capital Repatriation",
    description: "Repatriation of capital investments and dividends",
    volume: 15,
    value: 1000000000,
    status: "Pending",
    lastUpdated: "2024-01-13",
    applications: 45,
    approvalRate: 76,
  },
  {
    id: "unclassified",
    name: "Unclassified",
    description:
      "Other foreign exchange transactions not covered by specific forms",
    volume: 40,
    value: 30000000,
    status: "Completed",
    lastUpdated: "2024-01-12",
    applications: 89,
    approvalRate: 82,
  },
];

export default function FxUtilization() {
  const [selectedForm, setSelectedForm] = useState<FormData | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredForms = formsData.filter((form) => {
    const matchesSearch =
      form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || form.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (selectedForm) {
    return (
      <div className="p-8">
        <div className="mb-6">
          <Button
            className="mb-4"
            variant="ghost"
            onClick={() => setSelectedForm(null)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Forms
          </Button>
          <h1 className="text-3xl font-bold mb-2">{selectedForm.name}</h1>
          <p className="text-gray-600">{selectedForm.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Volume
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{selectedForm.volume}</div>
              <p className="text-xs text-muted-foreground">transactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${selectedForm.value.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">total processed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Applications
              </CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {selectedForm.applications}
              </div>
              <p className="text-xs text-muted-foreground">submitted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Approval Rate
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {selectedForm.approvalRate}%
              </div>
              <p className="text-xs text-muted-foreground">success rate</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Form Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <Badge className={getStatusColor(selectedForm.status)}>
                  {selectedForm.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Last Updated:</span>
                <span>
                  {new Date(selectedForm.lastUpdated).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Form ID:</span>
                <span className="font-mono text-sm">{selectedForm.id}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest transactions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-2 border-blue-500 pl-4">
                  <p className="font-medium">Application Approved</p>
                  <p className="text-sm text-gray-600">2 hours ago</p>
                </div>
                <div className="border-l-2 border-green-500 pl-4">
                  <p className="font-medium">Payment Processed</p>
                  <p className="text-sm text-gray-600">5 hours ago</p>
                </div>
                <div className="border-l-2 border-yellow-500 pl-4">
                  <p className="font-medium">Document Review</p>
                  <p className="text-sm text-gray-600">1 day ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabular Data Section */}
        <div className="mt-8">
          {selectedForm.id === "form-a" && <FormATable data={formAData} />}
          {selectedForm.id === "form-m" && <FormMTable data={formMData} />}
          {selectedForm.id === "capital-repatriation" && (
            <CapitalRepatriationTable data={capitalRepatriationData} />
          )}
          {selectedForm.id === "unclassified" && (
            <UnclassifiedTable data={unclassifiedData} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">FX Utilization Forms</h1>
        <p className="text-gray-600">
          Manage and monitor foreign exchange forms and transactions
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            className="pl-10"
            placeholder="Search forms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredForms.map((form) => (
          <Card
            key={form.id}
            className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => setSelectedForm(form)}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{form.name}</CardTitle>
                  <CardDescription className="mt-2 text-sm line-clamp-2">
                    {form.description}
                  </CardDescription>
                </div>
                <Badge className={getStatusColor(form.status)}>
                  {form.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Volume</p>
                  <p className="text-xl font-bold text-blue-600">
                    {form.volume}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Value</p>
                  <p className="text-xl font-bold text-green-600">
                    ${form.value.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{form.applications} apps</span>
                  <span>{form.approvalRate}% rate</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredForms.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No forms found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
