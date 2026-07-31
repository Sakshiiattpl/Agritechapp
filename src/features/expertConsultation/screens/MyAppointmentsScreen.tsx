import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  AppointmentCard,
} from "../components";

import useExpertConsultation from "../hooks/useExpertConsultation";

export default function MyAppointmentsScreen() {
  const {
    refreshing,
    refresh,
    appointments,
  } = useExpertConsultation();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="My Appointments"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Consultation History
        </AppText>

        {appointments.length === 0 ? (
          <AppText style={styles.empty}>
            No appointments available.
          </AppText>
        ) : (
          appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
            />
          ))
        )}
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
    marginBottom: 18,
  },

  empty: {
    textAlign: "center",
    marginTop: 60,
    color: "#888",
  },
});