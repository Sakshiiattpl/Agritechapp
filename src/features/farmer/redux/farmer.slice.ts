import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import FarmerService from "../services/farmer.service";
import type { FarmerDashboardResponse } from "../types";

import type {
  FarmerProfile,
  FarmerStatistic,
  WeatherData,
  QuickAction,
  MarketPrice,
  FarmHealthScore,
  TodaysTip,
} from "../types";

interface FarmerState {
  profile: FarmerProfile | null;
  statistics: FarmerStatistic[];
  weather: WeatherData | null;
  quickActions: QuickAction[];
  marketPrices: MarketPrice[];
  farmHealthScore: FarmHealthScore | null;
  todaysTip: TodaysTip | null;
  loading: boolean;
  error: string | null;
}

export const fetchFarmerDashboard = createAsyncThunk<FarmerDashboardResponse>(
  "farmer/dashboard",
  async () => {
    const response = await FarmerService.getDashboard();
    return response.data as FarmerDashboardResponse;
  }
);

const initialState: FarmerState = {
  profile: null,
  statistics: [],
  weather: null,
  quickActions: [],
  marketPrices: [],
  farmHealthScore: null,
  todaysTip: null,
  loading: false,
  error: null,
};

const farmerSlice = createSlice({
  name: "farmer",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFarmerDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFarmerDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile;
        state.statistics = action.payload.statistics;
        state.weather = action.payload.weather;
        state.quickActions = action.payload.quickActions;
        state.marketPrices = action.payload.marketPrices;
        state.farmHealthScore = action.payload.farmHealthScore;
        state.todaysTip = action.payload.todaysTip;
      })
      .addCase(fetchFarmerDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unable to load dashboard.";
      });
  },
});

export default farmerSlice.reducer;