import {
  useCallback,
  useEffect,
} from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/redux/hooks/hooks";

import {
  fetchRecommendations,
  setSeason,
  setSoil,
  setCategory,
} from "../redux/cropRecommendation.slice";

import {
  selectRecommendations,
  selectCropLoading,
  selectSelectedSeason,
  selectSelectedSoil,
  selectSelectedCategory,
} from "../selectors/cropRecommendation.selectors";

export default function useCropRecommendation() {
  const dispatch =
    useAppDispatch();

  const recommendations =
    useAppSelector(
      selectRecommendations
    );

  const loading =
    useAppSelector(
      selectCropLoading
    );

  const selectedSeason =
    useAppSelector(
      selectSelectedSeason
    );

  const selectedSoil =
    useAppSelector(
      selectSelectedSoil
    );

  const selectedCategory =
    useAppSelector(
      selectSelectedCategory
    );

  useEffect(() => {
    dispatch(fetchRecommendations());
  }, [dispatch]);

  const refresh =
    useCallback(() => {
      dispatch(fetchRecommendations());
    }, [dispatch]);

  return {
    recommendations,

    loading,

    selectedSeason,

    selectedSoil,

    selectedCategory,

    setSeason: (
      value: string | null
    ) =>
      dispatch(setSeason(value)),

    setSoil: (
      value: string | null
    ) =>
      dispatch(setSoil(value)),

    setCategory: (
      value: string | null
    ) =>
      dispatch(setCategory(value)),

    refresh,
  };
}