import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppCard,
  AppHeader,
  AppRefreshContainer,
  AppSectionHeader,
} from "@/components/ui";

import {
  AchievementCard,
  FarmInfoCard,
  ProfileHeader,
  ProfileMenuCard,
  ProfileStatCard,
} from "../components";

import useProfile from "../hooks/useProfile";

export default function ProfileScreen() {
  const {
    refreshing,
    refresh,

    profile,

    statistics,

    menus,

    achievements,

    farm,
  } = useProfile();

  if (!profile) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader title="My Profile" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="My Profile"
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <ProfileHeader
          profile={profile}
          onEdit={() =>
            router.push(
              "/(farmer)/profile/edit-profile"
            )
          }
        />

        <AppSectionHeader
          title="Statistics"
        />

        <View style={styles.statsGrid}>
          {statistics.map((item) => (
            <View
              key={item.id}
              style={styles.statItem}
            >
              <ProfileStatCard
                item={item}
              />
            </View>
          ))}
        </View>

        {farm && (
          <>
            <AppSectionHeader
              title="Farm Information"
            />

            <FarmInfoCard
              farm={farm}
            />
          </>
        )}

        {achievements.length > 0 && (
          <>
<AppSectionHeader
  title="Latest Achievement"
/>
            <AchievementCard
              item={achievements[0]}
            />
          </>
        )}

        <AppSectionHeader
          title="Account"
        />

        {menus.map((menu) => (
          <ProfileMenuCard
            key={menu.id}
            item={menu}
            onPress={() =>
              router.push(
                menu.route as any
              )
            }
          />
        ))}

        <View
          style={styles.bottomSpace}
        />
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statItem: {
    width: "48%",
    marginBottom: 16,
  },

  bottomSpace: {
    height: 30,
  },
});