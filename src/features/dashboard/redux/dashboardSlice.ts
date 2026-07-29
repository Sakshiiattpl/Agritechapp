import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import type {
  DashboardStatistic,
  DashboardUser,
  WeatherInfo,
  MarketPrice,
} from "../types";

import DashboardService from "../services/dashboard.service";

export const fetchDashboard =
  createAsyncThunk(
    "dashboard/fetchDashboard",

    async () => {
      const response =
        await DashboardService.getDashboard();

      return response.data;
    }
  );

export const refreshDashboard =
  createAsyncThunk(
    "dashboard/refreshDashboard",

    async () => {
      const response =
        await DashboardService.refreshDashboard();

      return response.data;
    }
  );

interface DashboardState {
  user: DashboardUser | null;

  statistics: DashboardStatistic[];

  weather: WeatherInfo | null;

  marketPrices: MarketPrice[];

  loading: boolean;

  refreshing: boolean;

  error: string | null;
}

const initialState: DashboardState = {
  user: null,

  statistics: [],

  weather: null,

  marketPrices: [],

  loading: false,

  refreshing: false,

  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchDashboard.pending,
        (state) => {
          state.loading = true;

          state.error = null;
        }
      )

      .addCase(
        fetchDashboard.fulfilled,
        (state, action) => {
          state.loading = false;

          state.user =
            action.payload.user;

          state.statistics =
            action.payload.statistics;

          state.weather =
            action.payload.weather;

          state.marketPrices =
            action.payload.marketPrices;
        }
      )

      .addCase(
        fetchDashboard.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.error.message ??
            "Unable to load dashboard.";
        }
      )

      .addCase(
        refreshDashboard.pending,
        (state) => {
          state.refreshing = true;
        }
      )

      .addCase(
        refreshDashboard.fulfilled,
        (state, action) => {
          state.refreshing = false;

          state.user =
            action.payload.user;

          state.statistics =
            action.payload.statistics;

          state.weather =
            action.payload.weather;

          state.marketPrices =
            action.payload.marketPrices;
        }
      )

      .addCase(
        refreshDashboard.rejected,
        (state, action) => {
          state.refreshing = false;

          state.error =
            action.error.message ??
            "Unable to refresh dashboard.";
        }
      );
  },
});

export default dashboardSlice.reducer;