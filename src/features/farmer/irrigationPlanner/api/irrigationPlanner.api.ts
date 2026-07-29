import {
  irrigationDashboard,
} from "../data/irrigationPlanner.data";

import type {
  IrrigationDashboard,
} from "../types";

class IrrigationPlannerApi {
  async getDashboard(): Promise<IrrigationDashboard> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(irrigationDashboard);
      }, 500);
    });
  }
}

export default new IrrigationPlannerApi();