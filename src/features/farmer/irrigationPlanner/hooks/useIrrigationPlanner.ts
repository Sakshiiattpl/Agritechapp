import { useEffect, useState } from "react";

import IrrigationPlannerService from "../services/irrigationPlanner.service";

import type {
  IrrigationAction,
  IrrigationHistory,
  IrrigationPlan,
  IrrigationRecommendation,
  IrrigationStatistic,
  WaterLevel,
} from "../types";

export default function useIrrigationPlanner() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [plan, setPlan] =
    useState<IrrigationPlan | null>(null);

  const [statistics, setStatistics] =
    useState<IrrigationStatistic[]>([]);

  const [waterLevels, setWaterLevels] =
    useState<WaterLevel[]>([]);

  const [recommendations, setRecommendations] =
    useState<IrrigationRecommendation[]>([]);

  const [history, setHistory] =
    useState<IrrigationHistory[]>([]);

  const [actions, setActions] =
    useState<IrrigationAction[]>([]);


  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data =
        await IrrigationPlannerService.getDashboard();

      setPlan(data.plan);

      setStatistics(
        data.statistics
      );

      setWaterLevels(
        data.waterLevels
      );

      setRecommendations(
        data.recommendations
      );

      setHistory(
        data.history
      );

      setActions(
        data.actions
      );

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

    plan,

    statistics,

    waterLevels,

    recommendations,

    history,

    actions,
  };
}