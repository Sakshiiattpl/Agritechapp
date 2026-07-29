import type {
  CropRecommendation,
  DashboardUser,
} from "../types";

export const SOIL_TYPES = [
  {
    id: "1",
    name: "Black Soil",
  },
  {
    id: "2",
    name: "Red Soil",
  },
  {
    id: "3",
    name: "Alluvial Soil",
  },
];

export const SEASONS = [
  {
    id: "1",
    name: "Kharif",
  },
  {
    id: "2",
    name: "Rabi",
  },
  {
    id: "3",
    name: "Zaid",
  },
];

export const RECOMMENDATIONS: CropRecommendation[] = [
  {
    id: "1",
    cropName: "Wheat",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    season: "Rabi",
    soilType: "Black Soil",
    waterRequirement: "Medium",
    duration: "120 Days",
    profitability: "High",
    suitability: 96,
  },
  {
    id: "2",
    cropName: "Mustard",
    image:
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=800",
    season: "Rabi",
    soilType: "Alluvial Soil",
    waterRequirement: "Low",
    duration: "110 Days",
    profitability: "High",
    suitability: 92,
  },
];