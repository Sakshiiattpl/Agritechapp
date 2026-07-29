import FertilizerRecommendationApi from "../api/fertilizerRecommendation.api";

import type {
  FertilizerDashboard,
} from "../types";


class FertilizerRecommendationService {

  async getDashboard(): Promise<FertilizerDashboard> {
    try {

      const data =
        await FertilizerRecommendationApi.getDashboard();

      return data;

    } catch (error) {

      console.error(
        "Failed to load fertilizer recommendation dashboard:",
        error
      );

      throw error;
    }
  }

}


export default new FertilizerRecommendationService();