import {
  fertilizerDashboard,
} from "../data/fertilizerRecommendation.data";

import type {
  FertilizerDashboard,
} from "../types";


class FertilizerRecommendationApi {

  async getDashboard(): Promise<FertilizerDashboard> {
    return new Promise((resolve) => {

      setTimeout(() => {
        resolve(fertilizerDashboard);
      }, 500);

    });
  }

}


export default new FertilizerRecommendationApi();