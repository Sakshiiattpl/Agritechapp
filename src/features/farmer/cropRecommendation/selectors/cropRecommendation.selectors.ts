import { RootState } from "@/redux/store";

export const selectCropRecommendation =
  (state: RootState) =>
    state.cropRecommendation;

export const selectRecommendations =
  (state: RootState) =>
    state.cropRecommendation.recommendations;

export const selectCropLoading =
  (state: RootState) =>
    state.cropRecommendation.loading;

export const selectSelectedSeason =
  (state: RootState) =>
    state.cropRecommendation.selectedSeason;

export const selectSelectedSoil =
  (state: RootState) =>
    state.cropRecommendation.selectedSoil;

export const selectSelectedCategory =
  (state: RootState) =>
    state.cropRecommendation.selectedCategory;