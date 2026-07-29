import { RootState } from "@/redux/store";

export const selectFarmer =
  (state: RootState) => state.farmer;

export const selectFarmerProfile =
  (state: RootState) =>
    state.farmer.profile;

export const selectFarmerStats =
  (state: RootState) =>
    state.farmer.statistics;

export const selectWeather =
  (state: RootState) =>
    state.farmer.weather;

export const selectQuickActions =
  (state: RootState) =>
    state.farmer.quickActions;

export const selectMarketPrices =
  (state: RootState) =>
    state.farmer.marketPrices;

export const selectLoading =
  (state: RootState) =>
    state.farmer.loading;

  export const selectFarmHealthScore = (state: RootState) =>
  state.farmer.farmHealthScore;

export const selectTodaysTip = (state: RootState) =>
  state.farmer.todaysTip;