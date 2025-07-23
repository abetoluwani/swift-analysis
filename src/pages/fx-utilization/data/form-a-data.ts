export interface FormARecord {
    id: string;
    applicationDate: string;
    applicantName: string;
    applicantId: string;
    travelType: "PTA" | "BTA";
    destination: string;
    amount: number;
    purpose: string;
    status: "Approved" | "Pending" | "Rejected";
    approvedDate?: string;
    bankName: string;
    accountNumber: string;
}

export const formAData: FormARecord[] = [
    {
        id: "FA-001",
        applicationDate: "2024-01-15",
        applicantName: "John Doe",
        applicantId: "ID123456789",
        travelType: "PTA",
        destination: "United Kingdom",
        amount: 5000,
        purpose: "Medical Treatment",
        status: "Approved",
        approvedDate: "2024-01-16",
        bankName: "First Bank Nigeria",
        accountNumber: "1234567890",
    },
    {
        id: "FA-002",
        applicationDate: "2024-01-14",
        applicantName: "Jane Smith",
        applicantId: "ID987654321",
        travelType: "BTA",
        destination: "United States",
        amount: 10000,
        purpose: "Business Conference",
        status: "Approved",
        approvedDate: "2024-01-15",
        bankName: "Access Bank",
        accountNumber: "0987654321",
    },
    {
        id: "FA-003",
        applicationDate: "2024-01-13",
        applicantName: "Michael Johnson",
        applicantId: "ID456789123",
        travelType: "PTA",
        destination: "Canada",
        amount: 7500,
        purpose: "Education",
        status: "Pending",
        bankName: "GTBank",
        accountNumber: "5678901234",
    },
    {
        id: "FA-004",
        applicationDate: "2024-01-12",
        applicantName: "Sarah Williams",
        applicantId: "ID789123456",
        travelType: "BTA",
        destination: "Germany",
        amount: 8000,
        purpose: "Trade Fair",
        status: "Rejected",
        bankName: "UBA",
        accountNumber: "2345678901",
    },
    {
        id: "FA-005",
        applicationDate: "2024-01-11",
        applicantName: "David Brown",
        applicantId: "ID321654987",
        travelType: "PTA",
        destination: "Australia",
        amount: 12000,
        purpose: "Tourism",
        status: "Approved",
        approvedDate: "2024-01-13",
        bankName: "Zenith Bank",
        accountNumber: "6789012345",
    },
];
