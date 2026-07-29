import IrrigationPlannerApi from "../api/irrigationPlanner.api";

import type {
  IrrigationDashboard,
} from "../types";

class IrrigationPlannerService {
  async getDashboard(): Promise<IrrigationDashboard> {
    try {
      const data =
        await IrrigationPlannerApi.getDashboard();

      return data;
    } catch (error) {
      console.error(
        "Failed to load irrigation planner dashboard:",
        error
      );

      throw error;
    }
  }
}

export default new IrrigationPlannerService();