import SoilHealthApi from "../api/soilHealth.api";

import type {
  SoilDashboard,
} from "../types";

class SoilHealthService {
  async getDashboard(): Promise<SoilDashboard> {
    try {
      return await SoilHealthApi.getDashboard();
    } catch (error) {
      console.error(
        "Failed to load soil health dashboard:",
        error
      );

      throw error;
    }
  }
}

export default new SoilHealthService();