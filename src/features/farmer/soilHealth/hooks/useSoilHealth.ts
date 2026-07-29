import { useEffect, useState } from "react";

import SoilHealthService from "../services/soilHealth.service";

import type {
  SoilAction,
  SoilHealth,
  SoilHistory,
  SoilNutrient,
  SoilParameter,
  SoilRecommendation,
  SoilStatistic,
} from "../types";

export default function useSoilHealth() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [health, setHealth] =
    useState<SoilHealth | null>(null);

  const [statistics, setStatistics] =
    useState<SoilStatistic[]>([]);

  const [parameters, setParameters] =
    useState<SoilParameter[]>([]);

  const [nutrients, setNutrients] =
    useState<SoilNutrient[]>([]);

  const [recommendations, setRecommendations] =
    useState<SoilRecommendation[]>([]);

  const [history, setHistory] =
    useState<SoilHistory[]>([]);

  const [actions, setActions] =
    useState<SoilAction[]>([]);

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data =
        await SoilHealthService.getDashboard();

      setHealth(data.health);

      setStatistics(data.statistics);

      setParameters(data.parameters);

      setNutrients(data.nutrients);

      setRecommendations(
        data.recommendations
      );

      setHistory(data.history);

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

    health,

    statistics,

    parameters,

    nutrients,

    recommendations,

    history,

    actions,
  };
}