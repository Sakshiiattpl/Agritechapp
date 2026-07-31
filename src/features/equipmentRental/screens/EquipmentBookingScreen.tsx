import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
} from "@/components/ui";

export default function EquipmentBookingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Book Equipment"
        showBackButton
      />

      <AppCard style={styles.card}>
        <AppInput
          label="Start Date"
          placeholder="DD/MM/YYYY"
        />

        <AppInput
          label="End Date"
          placeholder="DD/MM/YYYY"
        />

        <AppInput
          label="Purpose"
          placeholder="Purpose of rental"
        />

        <AppInput
          label="Delivery Address"
          placeholder="Enter address"
          multiline
        />

        <AppText style={styles.note}>
          Booking is currently using dummy
          data. Backend integration will be
          added later.
        </AppText>

        <AppButton
          title="Confirm Booking"
          onPress={() => {}}
        />
      </AppCard>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  card: {
    margin: 20,
  },

  note: {
    marginVertical: 20,
    color: "#777",
  },
});