import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import {
  SmartGuide,
  CropAdvisory,
  PestDisease,
  CalendarTask,
  FarmingTask,
} from "../types";

interface SmartGuideState {
  menu: SmartGuide[];
  advisories: CropAdvisory[];
  diseases: PestDisease[];
  calendar: CalendarTask[];
  tasks: FarmingTask[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
}

const initialState: SmartGuideState = {
  menu: [],
  advisories: [],
  diseases: [],
  calendar: [],
  tasks: [],
  loading: false,
  refreshing: false,
  error: null,
};

const smartGuideSlice = createSlice({
  name: "smartGuide",
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },

    setMenu(state, action: PayloadAction<SmartGuide[]>) {
      state.menu = action.payload;
    },

    setAdvisories(state, action: PayloadAction<CropAdvisory[]>) {
      state.advisories = action.payload;
    },

    setDiseases(state, action: PayloadAction<PestDisease[]>) {
      state.diseases = action.payload;
    },

    setCalendar(state, action: PayloadAction<CalendarTask[]>) {
      state.calendar = action.payload;
    },

    setTasks(state, action: PayloadAction<FarmingTask[]>) {
      state.tasks = action.payload;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },

    resetSmartGuide() {
      return initialState;
    },
  },
});

export const {
  setLoading,
  setRefreshing,
  setMenu,
  setAdvisories,
  setDiseases,
  setCalendar,
  setTasks,
  setError,
  resetSmartGuide,
} = smartGuideSlice.actions;

export default smartGuideSlice.reducer;