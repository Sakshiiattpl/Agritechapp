import {
  soilDashboard,
} from "../data/soilHealth.data";

import type {
  SoilDashboard,
} from "../types";

class SoilHealthApi {
  async getDashboard(): Promise<SoilDashboard> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(soilDashboard);
      }, 500);
    });
  }
}

export default new SoilHealthApi();