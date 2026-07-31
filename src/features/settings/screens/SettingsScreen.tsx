import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppHeader,
  AppRefreshContainer,
} from "@/components/ui";

import {
  SettingsGroup,
  SettingsUserCard,
} from "../components";

import useSettings from "../hooks/useSettings";

export default function SettingsScreen() {
  const {
    user,
    groups,
    refreshing,
    refresh,
  } = useSettings();

  const [switchValues, setSwitchValues] =
    useState<Record<string, boolean>>({});

  useEffect(() => {
    const values: Record<
      string,
      boolean
    > = {};

    groups.forEach((group) => {
      group.items.forEach((item) => {
        if (item.type === "switch") {
          values[item.id] =
            item.value ?? false;
        }
      });
    });

    setSwitchValues(values);
  }, [groups]);

  const handleSwitch = (
    id: string,
    value: boolean
  ) => {
    setSwitchValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleNavigation = (
    route?: string
  ) => {
    if (!route) return;

    router.push(route as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Settings"
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={
          styles.content
        }
      >
        {user && (
          <SettingsUserCard
            user={user}
          />
        )}

        {groups.map((group) => (
          <SettingsGroup
            key={group.id}
            group={group}
            switchValues={
              switchValues
            }
            onItemPress={
              handleNavigation
            }
            onSwitchChange={
              handleSwitch
            }
          />
        ))}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },
});