import {
  Disease,
  DiseaseCategory,
  ScanResult,
} from "../types";

export const DISEASE_CATEGORIES: DiseaseCategory[] = [
  {
    id: "all",
    title: "All",
  },
  {
    id: "wheat",
    title: "Wheat",
  },
  {
    id: "rice",
    title: "Rice",
  },
  {
    id: "cotton",
    title: "Cotton",
  },
  {
    id: "maize",
    title: "Maize",
  },
];

export const DISEASES: Disease[] = [
  {
    id: "1",
    crop: "Wheat",
    name: "Leaf Blight",
    severity: "Medium",
    image: "",

    symptoms: [
      "Yellow leaves",
      "Brown spots",
      "Dry leaf edges",
    ],

    treatment: [
      "Spray recommended fungicide",
      "Remove infected leaves",
      "Maintain proper drainage",
    ],

    prevention: [
      "Use disease-resistant seeds",
      "Avoid over irrigation",
      "Rotate crops every season",
    ],
  },

  {
    id: "2",
    crop: "Rice",
    name: "Blast Disease",
    severity: "High",
    image: "",

    symptoms: [
      "Diamond-shaped spots",
      "Dry leaves",
      "Neck rot",
    ],

    treatment: [
      "Apply Tricyclazole",
      "Reduce excess nitrogen",
      "Monitor field regularly",
    ],

    prevention: [
      "Balanced fertilizer",
      "Use certified seeds",
      "Proper water management",
    ],
  },

  {
    id: "3",
    crop: "Cotton",
    name: "Bacterial Blight",
    severity: "Low",
    image: "",

    symptoms: [
      "Water-soaked lesions",
      "Leaf drying",
      "Stem infection",
    ],

    treatment: [
      "Copper-based bactericide",
      "Remove infected plants",
    ],

    prevention: [
      "Disease-free seeds",
      "Field sanitation",
    ],
  },
];

export const AI_SCAN_RESULT: ScanResult = {
  disease: "Leaf Blight",

  confidence: 96,

  treatment: [
    "Spray Mancozeb Fungicide",
    "Avoid excessive irrigation",
    "Remove infected leaves",
  ],
};