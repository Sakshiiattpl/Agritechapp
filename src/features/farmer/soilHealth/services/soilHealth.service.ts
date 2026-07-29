import SoilHealthApi from "../api/soilHealth.api";

import type { SoilDashboard } from "../types";

class SoilHealthService {
  async getDashboard(): Promise<SoilDashboard> {
    try {
      return await SoilHealthApi.getDashboard();
    } catch (error) {
      console.error("Failed to load soil health dashboard:", error);
      throw error;
    }
  }

  async getSoilHealth(): Promise<SoilDashboard> {
    return this.getDashboard();
  }

  async refreshSoilHealth(): Promise<SoilDashboard> {
    return this.getDashboard();
  }
}

export default new SoilHealthService();