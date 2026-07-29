import { useCallback, useEffect } from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/redux/hooks/hooks";

import {
  fetchDashboard,
  refreshDashboard,
} from "../redux/dashboardSlice";

import {
  selectAiSuggestion,
  selectDashboardLoading,
  selectDashboardRefreshing,
  selectDashboardStats,
  selectDashboardUser,
  selectFarmSummary,
  selectMarketPrices,
  selectWeather,
} from "../selectors/dashboard.selectors";

import type {
  DashboardStatistic,
  DashboardUser,
  FarmSummary,
  WeatherInfo,
  MarketPrice,
} from "../types";

interface UseDashboardReturn {
  user: DashboardUser | null;
  statistics: DashboardStatistic[];
  weather: WeatherInfo | null;
  marketPrices: MarketPrice[];
  farmSummary: FarmSummary | null;
  aiSuggestion: string | null;
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export default function useDashboard(): UseDashboardReturn {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectDashboardUser);

  const statistics = useAppSelector(selectDashboardStats);

  const weather = useAppSelector(selectWeather);

  const marketPrices = useAppSelector(selectMarketPrices);

  const farmSummary = useAppSelector(selectFarmSummary);

  const aiSuggestion = useAppSelector(selectAiSuggestion);

  const loading = useAppSelector(selectDashboardLoading);

  const refreshing = useAppSelector(selectDashboardRefreshing);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  const onRefresh = useCallback(() => {
    dispatch(refreshDashboard());
  }, [dispatch]);

  return {
    user,
    statistics,
    weather,
    marketPrices,
    farmSummary,
    aiSuggestion,
    loading,
    refreshing,
    onRefresh,
  };
}