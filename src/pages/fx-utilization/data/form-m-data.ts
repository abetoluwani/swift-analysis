export interface FormMRecord {
    id: string;
    applicationDate: string;
    importerName: string;
    importerTin: string;
    goodsDescription: string;
    hsCode: string;
    countryOfOrigin: string;
    invoiceAmount: number;
    currency: string;
    exchangeRate: number;
    nairaEquivalent: number;
    status: "Cleared" | "Under Review" | "Rejected";
    portOfEntry: string;
    bankName: string;
    accountNumber?: string;
}

export const formMData: FormMRecord[] = [
    {
        id: "FM-001",
        applicationDate: "2024-01-15",
        importerName: "ABC Trading Company",
        importerTin: "TIN12345678",
        goodsDescription: "Industrial Machinery",
        hsCode: "8471.30.00",
        countryOfOrigin: "China",
        invoiceAmount: 50000,
        currency: "USD",
        exchangeRate: 1580,
        nairaEquivalent: 79000000,
        status: "Cleared",
        portOfEntry: "Lagos Port",
        bankName: "First Bank Nigeria",
    },
    {
        id: "FM-002",
        applicationDate: "2024-01-14",
        importerName: "XYZ Imports Ltd",
        importerTin: "TIN87654321",
        goodsDescription: "Electronic Components",
        hsCode: "8542.31.00",
        countryOfOrigin: "South Korea",
        invoiceAmount: 25000,
        currency: "USD",
        exchangeRate: 1575,
        nairaEquivalent: 39375000,
        status: "Under Review",
        portOfEntry: "Port Harcourt",
        bankName: "CITI NY",
        accountNumber: "30474656363",
    },
    {
        id: "FM-003",
        applicationDate: "2024-01-13",
        importerName: "Global Tech Solutions",
        importerTin: "TIN45612378",
        goodsDescription: "Computer Hardware",
        hsCode: "8471.70.00",
        countryOfOrigin: "Taiwan",
        invoiceAmount: 75000,
        currency: "USD",
        exchangeRate: 1582,
        nairaEquivalent: 118650000,
        status: "Cleared",
        portOfEntry: "Lagos Port",
        bankName: "GTBank",
    },
    {
        id: "FM-004",
        applicationDate: "2024-01-12",
        importerName: "Steel Works Nigeria",
        importerTin: "TIN78945612",
        goodsDescription: "Steel Pipes",
        hsCode: "7306.30.00",
        countryOfOrigin: "India",
        invoiceAmount: 35000,
        currency: "USD",
        exchangeRate: 1578,
        nairaEquivalent: 55230000,
        status: "Rejected",
        portOfEntry: "Calabar Port",
        bankName: "UBA",
    },
    {
        id: "FM-005",
        applicationDate: "2024-01-11",
        importerName: "Pharma Distributors",
        importerTin: "TIN15935746",
        goodsDescription: "Pharmaceutical Products",
        hsCode: "3004.90.00",
        countryOfOrigin: "Germany",
        invoiceAmount: 100000,
        currency: "EUR",
        exchangeRate: 1720,
        nairaEquivalent: 172000000,
        status: "Under Review",
        portOfEntry: "Lagos Port",
        bankName: "Zenith Bank",
    },
];
