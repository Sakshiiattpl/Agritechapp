import { useMemo, useState } from "react";

import {
  BANKS,
  FINANCE_DASHBOARD,
  LOAN_CATEGORIES,
  LOAN_HISTORY,
  LOANS,
  LOAN_STATISTICS,
} from "../data/finance.data";

export default function useFinance() {
  const [refreshing, setRefreshing] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const refresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  };

  const loans = useMemo(() => {
    if (selectedCategory === "All") {
      return LOANS;
    }

    return LOANS.filter(
      (loan) => loan.scheme === selectedCategory
    );
  }, [selectedCategory]);

  return {
    refreshing,
    refresh,

    dashboard: FINANCE_DASHBOARD,

    statistics: LOAN_STATISTICS,

    categories: LOAN_CATEGORIES,

    loans,

    history: LOAN_HISTORY,

    banks: BANKS,

    selectedCategory,

    setSelectedCategory,
  };
}