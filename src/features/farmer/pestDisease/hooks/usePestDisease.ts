import { useMemo, useState } from "react";

import {
  AI_SCAN_RESULT,
  DISEASE_CATEGORIES,
  DISEASES,
} from "../data/pestDisease.data";

export default function usePestDisease() {
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [selectedDiseaseId, setSelectedDiseaseId] =
    useState<string | null>(null);

  const refresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 700);
  };

  const filteredDiseases = useMemo(() => {
    return DISEASES.filter((item) => {
      const categoryMatch =
        selectedCategory === "all" ||
        item.crop.toLowerCase() === selectedCategory;

      const searchMatch =
        item.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.crop
          .toLowerCase()
          .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [search, selectedCategory]);

  const selectedDisease =
    DISEASES.find(
      (item) => item.id === selectedDiseaseId
    ) ?? filteredDiseases[0];

  return {
    refreshing,

    refresh,

    search,

    setSearch,

    categories: DISEASE_CATEGORIES,

    selectedCategory,

    setSelectedCategory,

    diseases: filteredDiseases,

    selectedDisease,

    setSelectedDiseaseId,

    aiResult: AI_SCAN_RESULT,
  };
}