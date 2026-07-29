import { RootState } from "@/redux/store";

export const selectDashboard =
  (state: RootState) =>
    state.dashboard;

export const selectDashboardUser =
  (state: RootState) =>
    state.dashboard.user;

export const selectDashboardStats =
  (state: RootState) =>
    state.dashboard.statistics;

export const selectWeather =
  (state: RootState) =>
    state.dashboard.weather;

export const selectMarketPrices =
  (state: RootState) =>
    state.dashboard.marketPrices;

export const selectDashboardLoading =
  (state: RootState) =>
    state.dashboard.loading;

export const selectDashboardRefreshing =
  (state: RootState) =>
    state.dashboard.refreshing;

  export const selectFarmSummary = (state: RootState) =>
  state.dashboard.farmSummary;
 
export const selectAiSuggestion = (state: RootState) =>
  state.dashboard.aiSuggestion;