import {
  useEffect,
  useState,
} from "react";

import FertilizerRecommendationService from "../services/fertilizerRecommendation.service";

import type {
  FertilizerAction,
  FertilizerAdvice,
  FertilizerCrop,
  FertilizerRecommendation,
  FertilizerStatistic,
  SoilNutrient,
} from "../types";


export default function useFertilizerRecommendation() {

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);


  const [recommendation, setRecommendation] =
    useState<FertilizerRecommendation | null>(null);


  const [statistics, setStatistics] =
    useState<FertilizerStatistic[]>([]);


  const [nutrients, setNutrients] =
    useState<SoilNutrient[]>([]);


  const [crops, setCrops] =
    useState<FertilizerCrop[]>([]);


  const [advice, setAdvice] =
    useState<FertilizerAdvice[]>([]);


  const [actions, setActions] =
    useState<FertilizerAction[]>([]);



  const loadDashboard = async () => {

    setLoading(true);

    try {

      const data =
        await FertilizerRecommendationService.getDashboard();


      setRecommendation(
        data.recommendation
      );


      setStatistics(
        data.statistics
      );


      setNutrients(
        data.nutrients
      );


      setCrops(
        data.crops
      );


      setAdvice(
        data.advice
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


    recommendation,

    statistics,

    nutrients,

    crops,

    advice,

    actions,

  };
}