// src/features/farmer/cropAdvisory/services/cropAdvisory.service.ts

import {
  CROP_ADVISORIES,
  CROP_CATEGORIES,
  AI_RECOMMENDATION,
} from "../data/cropAdvisory.data";
import type { CropAdvisory, CropCategory, AIRecommendation } from "../types";

export const CropAdvisoryService = {
  getCategories: async (): Promise<CropCategory[]> => {
    return CROP_CATEGORIES;
  },

  getCropAdvisories: async (): Promise<CropAdvisory[]> => {
    return CROP_ADVISORIES;
  },

  getRecommendation: async (): Promise<AIRecommendation> => {
    return AI_RECOMMENDATION;
  },

  getAdvisory: async (cropName: string): Promise<CropAdvisory | null> => {
    const advisory = CROP_ADVISORIES.find((item) => item.crop === cropName);
    return advisory ?? null;
  },
};