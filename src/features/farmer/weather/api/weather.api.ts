import {
  weatherDashboard,
} from "../data/weather.data";

import type {
  WeatherDashboard,
} from "../types";

class WeatherAdvisoryApi {
  async getDashboard(): Promise<WeatherDashboard> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(weatherDashboard);
      }, 500);
    });
  }
}

export default new WeatherAdvisoryApi();