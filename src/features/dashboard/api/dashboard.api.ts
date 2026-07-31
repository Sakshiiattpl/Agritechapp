import {
  DASHBOARD_STATS,
  DASHBOARD_USER,
} from "../data/dashboard.data";

import {
  MARKET_PRICES,
} from "../data/market.data";

import {
  WEATHER_DATA,
} from "../data/weather.data";                                                                                                    

import type {
  DashboardStatistic,
  DashboardUser,
  WeatherInfo,
  MarketPrice,
} from "../types";

export interface DashboardResponse {
  success: boolean;

  data: {
    user: DashboardUser;

    statistics: DashboardStatistic[];

    weather: WeatherInfo;

    marketPrices: MarketPrice[];
  };
}

const delay = (ms: number) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );

export async function getDashboard(): Promise<DashboardResponse> {
  await delay(700);

  return {
    success: true,

    data: {
      user: DASHBOARD_USER,

      statistics: DASHBOARD_STATS,

      weather: WEATHER_DATA,

      marketPrices: MARKET_PRICES,
    },
  };
}

export async function refreshDashboard(): Promise<DashboardResponse> {
  await delay(1000);

  return {
    success: true,

    data: {
      user: DASHBOARD_USER,

      statistics: DASHBOARD_STATS,

      weather: WEATHER_DATA,

      marketPrices: MARKET_PRICES,
    },
  };
}