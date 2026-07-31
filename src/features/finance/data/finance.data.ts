import type {
  Bank,
  FinanceDashboard,
  Loan,
  LoanCategory,
 LoanHistory,
  LoanStatistic,
} from "../types";

export const FINANCE_DASHBOARD: FinanceDashboard = {
  totalLoans: 24,
  activeLoans: 8,
  eligibleAmount: 500000,
  pendingApplications: 2,
};

export const LOAN_STATISTICS: LoanStatistic[] = [
  {
    id: "1",
    title: "Schemes",
    value: "24",
    icon: "cash",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Banks",
    value: "18",
    icon: "business",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Eligible",
    value: "₹5L",
    icon: "wallet",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Pending",
    value: "02",
    icon: "time",
    color: "#8E24AA",
  },
];

export const LOAN_CATEGORIES: LoanCategory[] = [
  {
    id: "1",
    title: "All",
    icon: "apps",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Crop Loan",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "3",
    title: "KCC",
    icon: "card",
    color: "#1976D2",
  },
  {
    id: "4",
    title: "Subsidy",
    icon: "gift",
    color: "#FB8C00",
  },
];

export const LOANS: Loan[] = [
  {
    id: "1",
    bank: "State Bank of India",
    scheme: "Crop Loan",
    amount: 200000,
    interestRate: 7,
    tenure: 24,
    maxAmount: 500000,
    processingTime: "5 Days",
    eligibility: "Farmer with land records",
    description: "Short-term crop cultivation loan.",
  },
  {
    id: "2",
    bank: "Punjab National Bank",
    scheme: "Kisan Credit Card",
    amount: 300000,
    interestRate: 6.5,
    tenure: 36,
    maxAmount: 800000,
    processingTime: "7 Days",
    eligibility: "KCC Eligible Farmer",
    description: "Flexible agricultural credit.",
  },
];

export const LOAN_HISTORY: LoanHistory[] = [
  {
    id: "1",
    loanNumber: "LN2026001",
    bank: "State Bank of India",
    amount: 200000,
    emi: 9200,
    status: "Active",
    startDate: "01 Jan 2026",
    endDate: "01 Jan 2028",
  },
];

export const BANKS: Bank[] = [
  {
    id: "1",
    name: "State Bank of India",
    logo: "",
    rating: 4.8,
    branches: 22000,
  },
  {
    id: "2",
    name: "Punjab National Bank",
    logo: "",
    rating: 4.6,
    branches: 12000,
  },
];