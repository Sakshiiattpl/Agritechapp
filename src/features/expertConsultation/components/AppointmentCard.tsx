import React from "react";
import { StyleSheet, View } from "react-native";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

import type { Appointment } from "../types";

interface Props {
  appointment: Appointment;
}

export default function AppointmentCard({
  appointment,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.name}>
        {appointment.expertName}
      </AppText>

      <AppText>
        {appointment.specialization}
      </AppText>

      <AppText>
        {appointment.date}
      </AppText>

      <AppText>
        {appointment.time}
      </AppText>

      <AppText>
        {appointment.type}
      </AppText>

      <View style={styles.footer}>
        <AppBadge
          label={appointment.status}
          variant={
            appointment.status === "Upcoming"
              ? "info"
              : appointment.status === "Completed"
              ? "success"
              : "error"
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

  name: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },

  footer: {
    marginTop: 14,
  },
});