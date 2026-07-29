import { RootState } from "@/redux/store";

export const selectSmartGuide =
  (state: RootState) => state.smartGuide;

export const selectGuideMenu =
  (state: RootState) => state.smartGuide.menu;

export const selectCropAdvisories =
  (state: RootState) => state.smartGuide.advisories;

export const selectPestDiseases =
  (state: RootState) => state.smartGuide.diseases;

export const selectCalendar =
  (state: RootState) => state.smartGuide.calendar;

export const selectTasks =
  (state: RootState) => state.smartGuide.tasks;

export const selectGuideLoading =
  (state: RootState) => state.smartGuide.loading;

export const selectGuideRefreshing =
  (state: RootState) => state.smartGuide.refreshing;