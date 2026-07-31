import { useEffect, useState } from "react";

import ProfileService from "../services/profile.service";

import type {
  Achievement,
  FarmerProfile,
  FarmInfo,
  ProfileMenu,
  ProfileStatistic,
} from "../types";

export default function useProfile() {
  const [refreshing, setRefreshing] = useState(false);

  const [profile, setProfile] =
    useState<FarmerProfile | null>(null);

  const [statistics, setStatistics] =
    useState<ProfileStatistic[]>([]);

  const [menus, setMenus] =
    useState<ProfileMenu[]>([]);

  const [achievements, setAchievements] =
    useState<Achievement[]>([]);

  const [farm, setFarm] =
    useState<FarmInfo | null>(null);

  const load = async () => {
    const data =
      await ProfileService.getProfile();

    setProfile(data.profile);
    setStatistics(data.statistics);
    setMenus(data.menus);
    setAchievements(data.achievements);
    setFarm(data.farm);
  };

  useEffect(() => {
    load();
  }, []);

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return {
    refreshing,
    refresh,

    profile,

    statistics,

    menus,

    achievements,

    farm,
  };
}