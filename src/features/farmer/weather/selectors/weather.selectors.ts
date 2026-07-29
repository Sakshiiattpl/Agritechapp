import { RootState } from "@/redux/store";

export const selectCurrentWeather =
  (state: RootState) =>
    state.weather.current;

export const selectForecast =
  (state: RootState) =>
    state.weather.forecast;

export const selectWeatherAlerts =
  (state: RootState) =>
    state.weather.alerts;

export const selectFarmingAdvice =
  (state: RootState) =>
    state.weather.advice;

export const selectWeatherLoading =
  (state: RootState) =>
    state.weather.loading;

export const selectWeatherRefreshing =
  (state: RootState) =>
    state.weather.refreshing;