import WeatherAdvisoryApi from "../api/weather.api";

import type {
  WeatherDashboard,
} from "../types";

class WeatherAdvisoryService {
  async getDashboard(): Promise<WeatherDashboard> {
    try {
      return await WeatherAdvisoryApi.getDashboard();
    } catch (error) {
      console.error(
        "Failed to load weather advisory dashboard:",
        error
      );

      throw error;
    }
  }
}

export default new WeatherAdvisoryService();