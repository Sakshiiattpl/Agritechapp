import { Ionicons } from "@expo/vector-icons";

export interface FinanceDashboard {
  totalLoans: number;
  activeLoans: number;
  eligibleAmount: number;
  pendingApplications: number;
}

export interface LoanStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface LoanCategory {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface Loan {
  id: string;
  bank: string;
  scheme: string;
  amount: number;
  interestRate: number;
  tenure: number;
  maxAmount: number;
  processingTime: string;
  eligibility: string;
  description: string;
}

export interface LoanHistory {
  id: string;
  loanNumber: string;
  bank: string;
  amount: number;
  emi: number;
  status: "Active" | "Closed" | "Pending";
  startDate: string;
  endDate: string;
}

export interface Bank {
  id: string;
  name: string;
  logo: string;
  rating: number;
  branches: number;
}

export interface EMIResult {
  loanAmount: number;
  interestRate: number;
  tenure: number;
  emi: number;
  totalInterest: number;
  totalAmount: number;
}