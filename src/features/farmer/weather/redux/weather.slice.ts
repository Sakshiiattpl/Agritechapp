import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import type {
  CurrentWeather,
  DailyForecast,
  WeatherAlert,
  FarmingAdvice,
} from "../types";

import WeatherService from "../services/weather.service";

export const fetchWeather =
  createAsyncThunk(
    "weather/fetch",

    async () => {
      const response =
        await WeatherService.getWeather();

      return response.data;
    }
  );

export const refreshWeather =
  createAsyncThunk(
    "weather/refresh",

    async () => {
      const response =
        await WeatherService.refreshWeather();

      return response.data;
    }
  );

interface WeatherState {
  current: CurrentWeather | null;

  forecast: DailyForecast[];

  alerts: WeatherAlert[];

  advice: FarmingAdvice[];

  loading: boolean;

  refreshing: boolean;

  error: string | null;
}

const initialState: WeatherState = {
  current: null,

  forecast: [],

  alerts: [],

  advice: [],

  loading: false,

  refreshing: false,

  error: null,
};

const weatherSlice = createSlice({
  name: "weather",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchWeather.pending,
        (state) => {
          state.loading = true;

          state.error = null;
        }
      )

      .addCase(
        fetchWeather.fulfilled,
        (state, action) => {
          state.loading = false;

          state.current =
            action.payload.current;

          state.forecast =
            action.payload.forecast;

          state.alerts =
            action.payload.alerts;

          state.advice =
            action.payload.advice;
        }
      )

      .addCase(
        fetchWeather.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.error.message ??
            "Unable to load weather.";
        }
      )

      .addCase(
        refreshWeather.pending,
        (state) => {
          state.refreshing = true;
        }
      )

      .addCase(
        refreshWeather.fulfilled,
        (state, action) => {
          state.refreshing = false;

          state.current =
            action.payload.current;

          state.forecast =
            action.payload.forecast;

          state.alerts =
            action.payload.alerts;

          state.advice =
            action.payload.advice;
        }
      )

      .addCase(
        refreshWeather.rejected,
        (state) => {
          state.refreshing = false;
        }
      );
  },
});

export default weatherSlice.reducer;