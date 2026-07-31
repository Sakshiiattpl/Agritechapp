import {
  useMemo,
  useState,
} from "react";

import {
  GOVERNMENT_SCHEMES,
  SCHEME_CATEGORIES,
  SCHEME_STATISTICS,
} from "../data/schemes.data";

export default function useGovernmentSchemes() {
  const [refreshing, setRefreshing] =
    useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const refresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  };

  const schemes = useMemo(() => {
    if (selectedCategory === "All") {
      return GOVERNMENT_SCHEMES;
    }

    return GOVERNMENT_SCHEMES.filter(
      (item) =>
        item.category ===
        selectedCategory
    );
  }, [selectedCategory]);

  return {
    refreshing,
    refresh,

    statistics:
      SCHEME_STATISTICS,

    categories:
      SCHEME_CATEGORIES,

    schemes,

    selectedCategory,

    setSelectedCategory,
  };
}