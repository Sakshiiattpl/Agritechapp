import {
  useEffect,
  useCallback,
} from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/redux/hooks/hooks";

import { fetchFarmerDashboard } from "../redux/farmer.slice";
import {
  selectFarmerProfile,
  selectFarmerStats,
  selectLoading,
  selectMarketPrices,
  selectQuickActions,
  selectWeather,
  selectFarmHealthScore,
  selectTodaysTip,
} from "../selectors/farmer.selectors";

export default function useFarmerDashboard() {
  const dispatch = useAppDispatch();

  const profile = useAppSelector(selectFarmerProfile);
  const statistics = useAppSelector(selectFarmerStats);
  const weather = useAppSelector(selectWeather);
  const quickActions = useAppSelector(selectQuickActions);
  const marketPrices = useAppSelector(selectMarketPrices);
  const farmHealthScore = useAppSelector(selectFarmHealthScore);
  const todaysTip = useAppSelector(selectTodaysTip);
  const loading = useAppSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchFarmerDashboard());
  }, [dispatch]);

  const refresh = useCallback(() => {
    dispatch(fetchFarmerDashboard());
  }, [dispatch]);

  return {
    profile,
    statistics,
    weather,
    quickActions,
    marketPrices,
    farmHealthScore,
    todaysTip,
    loading,
    refresh,
  };
}