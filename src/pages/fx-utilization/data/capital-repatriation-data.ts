export interface CapitalRepatriationRecord {
    id: string;
    applicationDate: string;
    investorName: string;
    investorType: "Individual" | "Corporate";
    investmentType: "FDI" | "Portfolio" | "Dividend";
    originalInvestmentAmount: number;
    repatriationAmount: number;
    currency: string;
    exchangeRate: number;
    nairaEquivalent: number;
    status: "Approved" | "Processing" | "Rejected";
    approvalDate?: string;
    bankName: string;
    beneficiaryAccount: string;
}

export const capitalRepatriationData: CapitalRepatriationRecord[] = [
    {
        id: "CR-001",
        applicationDate: "2024-01-15",
        investorName: "Shell Petroleum Development Company",
        investorType: "Corporate",
        investmentType: "Dividend",
        originalInvestmentAmount: 1000000000,
        repatriationAmount: 50000000,
        currency: "USD",
        exchangeRate: 1580,
        nairaEquivalent: 79000000000,
        status: "Approved",
        approvalDate: "2024-01-18",
        bankName: "Standard Chartered",
        beneficiaryAccount: "SC789012345",
    },
    {
        id: "CR-002",
        applicationDate: "2024-01-14",
        investorName: "MTN Nigeria Communications",
        investorType: "Corporate",
        investmentType: "FDI",
        originalInvestmentAmount: 750000000,
        repatriationAmount: 25000000,
        currency: "USD",
        exchangeRate: 1575,
        nairaEquivalent: 39375000000,
        status: "Processing",
        bankName: "Citibank Nigeria",
        beneficiaryAccount: "CT456789012",
    },
    {
        id: "CR-003",
        applicationDate: "2024-01-13",
        investorName: "John Investment Holdings",
        investorType: "Individual",
        investmentType: "Portfolio",
        originalInvestmentAmount: 10000000,
        repatriationAmount: 2000000,
        currency: "USD",
        exchangeRate: 1582,
        nairaEquivalent: 3164000000,
        status: "Approved",
        approvalDate: "2024-01-16",
        bankName: "First Bank Nigeria",
        beneficiaryAccount: "FB123456789",
    },
    {
        id: "CR-004",
        applicationDate: "2024-01-12",
        investorName: "Nestle Nigeria Plc",
        investorType: "Corporate",
        investmentType: "Dividend",
        originalInvestmentAmount: 500000000,
        repatriationAmount: 15000000,
        currency: "USD",
        exchangeRate: 1578,
        nairaEquivalent: 23670000000,
        status: "Rejected",
        bankName: "HSBC Nigeria",
        beneficiaryAccount: "HS987654321",
    },
];
