import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  SoilHealth,
  SoilRecommendation,
  FertilizerRecommendation,
} from "../types";

import SoilHealthService from "../services/soilHealth.service";

export const fetchSoilHealth = createAsyncThunk("soilHealth/fetch", async () => {
  const response = await SoilHealthService.getSoilHealth();
  return response;
});

export const refreshSoilHealth = createAsyncThunk("soilHealth/refresh", async () => {
  const response = await SoilHealthService.refreshSoilHealth();
  return response;
});

interface SoilHealthState {
  soilHealth: SoilHealth | null;
  recommendations: SoilRecommendation[];
  fertilizers: FertilizerRecommendation[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
}

const initialState: SoilHealthState = {
  soilHealth: null,
  recommendations: [],
  fertilizers: [],
  loading: false,
  refreshing: false,
  error: null,
};

const soilHealthSlice = createSlice({
  name: "soilHealth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSoilHealth.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSoilHealth.fulfilled, (state, action) => {
        state.loading = false;
        state.soilHealth = action.payload.health;
        state.recommendations = action.payload.recommendations;
      })
      .addCase(fetchSoilHealth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unable to load soil health.";
      })
      .addCase(refreshSoilHealth.pending, (state) => {
        state.refreshing = true;
      })
      .addCase(refreshSoilHealth.fulfilled, (state, action) => {
        state.refreshing = false;
        state.soilHealth = action.payload.health;
        state.recommendations = action.payload.recommendations;
      })
      .addCase(refreshSoilHealth.rejected, (state) => {
        state.refreshing = false;
      });
  },
});

export default soilHealthSlice.reducer;