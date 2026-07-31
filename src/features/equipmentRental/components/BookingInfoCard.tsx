import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  Booking,
} from "../types";

interface Props {
  booking: Booking;
}

export default function BookingInfoCard({
  booking,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        {booking.equipment}
      </AppText>

      <AppText>
        Owner : {booking.owner}
      </AppText>

      <AppText>
        {booking.startDate} → {booking.endDate}
      </AppText>

      <AppText style={styles.amount}>
        ₹{booking.totalAmount}
      </AppText>

      <View style={styles.footer}>
        <AppBadge
          label={booking.status}
          variant={
            booking.status ===
            "Completed"
              ? "success"
              : booking.status ===
                "Confirmed"
              ? "info"
              : "warning"
          }
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },

  title: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 8,
  },

  amount: {
    marginTop: 10,
    color: "#2E7D32",
    fontWeight: "700",
  },

  footer: {
    marginTop: 12,
  },
});