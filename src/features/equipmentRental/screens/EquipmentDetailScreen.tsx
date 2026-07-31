import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  AppBadge,
  AppButton,
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  EQUIPMENT,
} from "../data/equipment.data";

export default function EquipmentDetailScreen() {
  const { id } =
    useLocalSearchParams();

  const equipment =
    EQUIPMENT.find(
      (item) => item.id === id
    );

  if (!equipment) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Equipment"
          showBackButton
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={equipment.name}
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
      >
        <AppCard>
          <AppText style={styles.title}>
            {equipment.name}
          </AppText>

          <AppText>
            Owner : {equipment.owner}
          </AppText>

          <AppText>
            Location : {equipment.location}
          </AppText>

          <AppText>
            Rating : ⭐ {equipment.rating}
          </AppText>

          <AppText style={styles.price}>
            ₹{equipment.pricePerDay}/day
          </AppText>

          <AppText style={styles.description}>
            {equipment.description}
          </AppText>

          <AppBadge
            label={
              equipment.available
                ? "Available"
                : "Booked"
            }
            variant={
              equipment.available
                ? "success"
                : "warning"
            }
          />
        </AppCard>

        <AppButton
          title="Book Equipment"
          onPress={() =>
            router.push({
              pathname:
                "/(farmer)/equipment-rental/booking",
              params: {
                id: equipment.id,
              },
            })
          }
        />
      </ScrollView>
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
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  price: {
    marginTop: 10,
    color: "#2E7D32",
    fontWeight: "700",
  },

  description: {
    marginVertical: 16,
    lineHeight: 22,
  },
});