import type { RootState } from "@/redux/store";
import type { Disease } from "../types";

export const selectPestDiseaseList = (state: RootState) =>
  state.pestDisease.list;

export const selectSearchQuery = (state: RootState) =>
  state.pestDisease.searchQuery;

export const selectPestSelectedCrop = (state: RootState) =>
  state.pestDisease.selectedCrop;

export const selectPestDiseaseLoading = (state: RootState) =>
  state.pestDisease.loading;

export const selectFilteredPestDiseaseList = (state: RootState) => {
  const list: Disease[] = state.pestDisease.list;
  const query = state.pestDisease.searchQuery.toLowerCase().trim();

  if (!query) return list;

  return list.filter((item: Disease) => item.name.toLowerCase().includes(query));
};