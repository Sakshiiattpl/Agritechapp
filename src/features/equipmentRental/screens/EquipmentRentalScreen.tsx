import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppGrid,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  EquipmentCard,
  EquipmentCategory,
  EquipmentStatCard,
} from "../components";

import useEquipmentRental from "../hooks/useEquipmentRental";

export default function EquipmentRentalScreen() {
  const {
    refreshing,
    refresh,

    statistics,

    categories,

    equipment,

    selectedCategory,
    setSelectedCategory,
  } = useEquipmentRental();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Equipment Rental"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Overview
        </AppText>

        <AppGrid>
          {statistics.map((item) => (
            <EquipmentStatCard
              key={item.id}
              item={item}
            />
          ))}
        </AppGrid>

        <AppText style={styles.heading}>
          Categories
        </AppText>

        <EquipmentCategory
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

        <AppText style={styles.heading}>
          Available Equipment
        </AppText>

        {equipment.map((item) => (
          <EquipmentCard
            key={item.id}
            item={item}
            onPress={() =>
              router.push({
                pathname:
                  "/(farmer)/equipment-rental/detail",
                params: {
                  id: item.id,
                },
              })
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
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },
});