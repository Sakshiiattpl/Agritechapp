import { useEffect, useState } from "react";

import WeatherAdvisoryService from "../services/weather.service";

import type {
  CurrentWeather,
  HourlyForecast,
  WeatherAction,
  WeatherAdvisory,
  WeatherAlert,
  WeatherForecast,
  WeatherMetric,
  WeatherStatistic,
} from "../types";

export default function useWeatherAdvisory() {
  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [currentWeather, setCurrentWeather] =
    useState<CurrentWeather | null>(null);

  const [statistics, setStatistics] =
    useState<WeatherStatistic[]>([]);

  const [metrics, setMetrics] =
    useState<WeatherMetric[]>([]);

  const [hourlyForecast, setHourlyForecast] =
    useState<HourlyForecast[]>([]);

  const [forecast, setForecast] =
    useState<WeatherForecast[]>([]);

  const [advisories, setAdvisories] =
    useState<WeatherAdvisory[]>([]);

  const [alerts, setAlerts] =
    useState<WeatherAlert[]>([]);

  const [actions, setActions] =
    useState<WeatherAction[]>([]);

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data =
        await WeatherAdvisoryService.getDashboard();

      setCurrentWeather(data.current);

      setStatistics(data.statistics);

      setMetrics(data.metrics);

      setHourlyForecast(data.hourlyForecast);

      setForecast(data.forecast);

      setAdvisories(data.advisories);

      setAlerts(data.alerts);

      setActions(data.actions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const refresh = async () => {
    setRefreshing(true);

    await loadDashboard();

    setRefreshing(false);
  };

  return {
    loading,
    refreshing,
    refresh,

    currentWeather,

    statistics,

    metrics,

    hourlyForecast,

    forecast,

    advisories,

    alerts,

    actions,
  };
}