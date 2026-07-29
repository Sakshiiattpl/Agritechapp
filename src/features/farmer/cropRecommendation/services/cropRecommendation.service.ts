import * as CropAPI from "../api/cropRecommendation.api";

class CropRecommendationService {
  getRecommendations() {
    return CropAPI.getRecommendations();
  }
}

export default new CropRecommendationService();