import type { RootState } from "@/redux/store";

export const selectAdvisory = (state: RootState) =>
  state.cropAdvisory.advisory;

export const selectSelectedCrop = (state: RootState) =>
  state.cropAdvisory.selectedCrop;

export const selectActiveTab = (state: RootState) =>
  state.cropAdvisory.activeTab;

export const selectAdvisoryLoading = (state: RootState) =>
  state.cropAdvisory.loading;
