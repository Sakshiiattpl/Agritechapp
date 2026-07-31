import { useMemo, useState } from "react";

import {
    APPOINTMENTS,
    EXPERT_CATEGORIES,
    EXPERT_DASHBOARD,
    EXPERT_STATISTICS,
    EXPERTS,
} from "../data/expert.data";

export default function useExpertConsultation() {
    const [refreshing, setRefreshing] = useState(false);

    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const refresh = async () => {
        setRefreshing(true);

        setTimeout(() => {
            setRefreshing(false);
        }, 600);
    };

    const experts = useMemo(() => {
        if (selectedCategory === "All") {
            return EXPERTS;
        }

        return EXPERTS.filter(
            (item) =>
                item.specialization === selectedCategory
        );
    }, [selectedCategory]);

    return {
        refreshing,
        refresh,

        dashboard: EXPERT_DASHBOARD,

        statistics: EXPERT_STATISTICS,

        categories: EXPERT_CATEGORIES,

        experts,

        appointments: APPOINTMENTS,

        selectedCategory,

        setSelectedCategory,
    };
}