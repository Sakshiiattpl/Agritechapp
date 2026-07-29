import type { RootState } from "@/redux/store";

export const selectSoilHealth = (state: RootState) =>
  state.soilHealth.soilHealth;

export const selectSoilRecommendations = (state: RootState) =>
  state.soilHealth.recommendations;

export const selectFertilizers = (state: RootState) =>
  state.soilHealth.fertilizers;

export const selectSoilLoading = (state: RootState) =>
  state.soilHealth.loading;

export const selectSoilRefreshing = (state: RootState) =>
  state.soilHealth.refreshing;
