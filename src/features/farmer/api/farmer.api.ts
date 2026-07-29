import {
  FARMER_PROFILE,
  MARKET_PRICES,
  QUICK_ACTIONS,
  STATISTICS,
  WEATHER,
} from "../data/farmer.data";

export async function getDashboard() {
  await new Promise((resolve) =>
    setTimeout(resolve, 700)
  );

  return {
    success: true,
    data: {
      profile: FARMER_PROFILE,
      statistics: STATISTICS,
      weather: WEATHER,
      quickActions: QUICK_ACTIONS,
      marketPrices: MARKET_PRICES,
    },
  };
}