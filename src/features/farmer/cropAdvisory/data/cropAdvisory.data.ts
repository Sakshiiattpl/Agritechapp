import {
  AIRecommendation,
  CropAdvisory,
  CropCategory,
} from "../types";

export const CROP_CATEGORIES: CropCategory[] = [
  {
    id: "1",
    title: "Wheat",
  },
  {
    id: "2",
    title: "Rice",
  },
  {
    id: "3",
    title: "Maize",
  },
  {
    id: "4",
    title: "Cotton",
  },
];

export const CROP_ADVISORIES: CropAdvisory[] = [
  {
    id: "1",
    crop: "Wheat",
    title: "Ideal Sowing Time",
    description:
      "Start sowing between October and November for maximum production.",
    season: "Rabi",
    sowing: "Oct - Nov",
    soil: "Loamy Soil",
    image: "",
  },
  {
    id: "2",
    crop: "Rice",
    title: "Water Management",
    description:
      "Maintain 5–7 cm standing water during vegetative stage.",
    season: "Kharif",
    sowing: "Jun - Jul",
    soil: "Clay Soil",
    image: "",
  },
];

export const AI_RECOMMENDATION: AIRecommendation = {
  title: "AI Recommendation",
  description:
    "Based on your soil and weather, Wheat is the most suitable crop this season.",
  icon: "sparkles",
};