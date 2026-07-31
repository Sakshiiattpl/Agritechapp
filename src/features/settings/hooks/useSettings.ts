import { useEffect, useState } from "react";

import SettingsService from "../services/settings.service";

import type {
  AboutApp,
  LanguageOption,
  SettingsGroup,
  SettingsUser,
} from "../types";

export default function useSettings() {
  const [refreshing, setRefreshing] = useState(false);

  const [user, setUser] =
    useState<SettingsUser | null>(null);

  const [groups, setGroups] =
    useState<SettingsGroup[]>([]);

  const [languages, setLanguages] =
    useState<LanguageOption[]>([]);

  const [about, setAbout] =
    useState<AboutApp | null>(null);

  const load = async () => {
    const data =
      await SettingsService.getSettings();

    setUser(data.user);
    setGroups(data.groups);
    setLanguages(data.languages);
    setAbout(data.about);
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
    user,
    groups,
    languages,
    about,
  };
}