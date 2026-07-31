import type {
  GovernmentScheme,
  SchemeCategory,
  SchemeStatistic,
} from "../types";

export const SCHEME_STATISTICS: SchemeStatistic[] = [
  {
    id: "1",
    title: "Schemes",
    value: "18",
    icon: "document-text",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Open",
    value: "12",
    icon: "checkmark-circle",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Closing Soon",
    value: "03",
    icon: "alarm",
    color: "#FB8C00",
  },
];

export const SCHEME_CATEGORIES: SchemeCategory[] = [
  {
    id: "1",
    title: "All",
  },
  {
    id: "2",
    title: "Subsidy",
  },
  {
    id: "3",
    title: "Insurance",
  },
  {
    id: "4",
    title: "Loan",
  },
  {
    id: "5",
    title: "Support",
  },
];

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: "1",
    title: "PM-Kisan Samman Nidhi",
    category: "Support",
    description:
      "Income support for eligible farmers.",
    benefits: [
      "₹6000 yearly assistance",
      "Direct Bank Transfer",
    ],
    eligibility: [
      "Registered Farmer",
      "Valid Aadhaar",
    ],
    documents: [
      "Aadhaar",
      "Bank Passbook",
      "Land Record",
    ],
    lastDate: "31 Dec 2026",
    status: "Open",
    icon: "cash",
    color: "#43A047",
  },
  {
    id: "2",
    title: "PM Fasal Bima Yojana",
    category: "Insurance",
    description:
      "Crop insurance against natural disasters.",
    benefits: [
      "Crop Protection",
      "Financial Security",
    ],
    eligibility: [
      "Farmer",
      "Cultivated Land",
    ],
    documents: [
      "Aadhaar",
      "Land Record",
      "Bank Account",
    ],
    lastDate: "15 Aug 2026",
    status: "Open",
    icon: "shield-checkmark",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Kisan Credit Card",
    category: "Loan",
    description:
      "Low-interest credit for farmers.",
    benefits: [
      "Easy Credit",
      "Low Interest",
    ],
    eligibility: [
      "Farmer",
      "Bank Account",
    ],
    documents: [
      "Aadhaar",
      "PAN",
      "Land Record",
    ],
    lastDate: "Always Open",
    status: "Open",
    icon: "card",
    color: "#FB8C00",
  },
];