import {
  useMemo,
  useState,
} from "react";

import {
  BOOKINGS,
  EQUIPMENT,
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_STATISTICS,
  RENTAL_DASHBOARD,
} from "../data/equipment.data";

export default function useEquipmentRental() {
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

  const equipment = useMemo(() => {
    if (selectedCategory === "All") {
      return EQUIPMENT;
    }

    return EQUIPMENT.filter(
      (item) =>
        item.category === selectedCategory
    );
  }, [selectedCategory]);

  return {
    refreshing,
    refresh,

    dashboard: RENTAL_DASHBOARD,

    statistics: EQUIPMENT_STATISTICS,

    categories: EQUIPMENT_CATEGORIES,

    equipment,

    bookings: BOOKINGS,

    selectedCategory,

    setSelectedCategory,
  };
}