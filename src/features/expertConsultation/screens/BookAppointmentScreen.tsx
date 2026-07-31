import React, { useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
} from "@/components/ui";

import { EXPERTS } from "../data/expert.data";

export default function BookAppointmentScreen() {
  const { id } = useLocalSearchParams();

  const expert = EXPERTS.find(
    (item) => item.id === id
  );

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("Video");
  const [notes, setNotes] = useState("");

  if (!expert) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Book Appointment"
          showBackButton
        />

        <View style={styles.center}>
          <AppText>
            Expert not found.
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Book Appointment"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
      >
        <AppCard style={styles.card}>
          <AppText style={styles.name}>
            {expert.name}
          </AppText>

          <AppText>
            {expert.specialization}
          </AppText>

          <AppText style={styles.fee}>
            Consultation Fee
          </AppText>

          <AppText style={styles.price}>
            ₹{expert.consultationFee}
          </AppText>
        </AppCard>

        <AppCard>
          <AppInput
            label="Appointment Date"
            placeholder="DD/MM/YYYY"
            value={date}
            onChangeText={setDate}
          />

          <AppInput
            label="Preferred Time"
            placeholder="10:30 AM"
            value={time}
            onChangeText={setTime}
          />

          <AppInput
            label="Consultation Type"
            placeholder="Video / Voice / Chat"
            value={type}
            onChangeText={setType}
          />

          <AppInput
            label="Problem Description"
            placeholder="Describe your crop issue..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={5}
          />
        </AppCard>

        <View style={styles.summary}>
          <AppText style={styles.summaryTitle}>
            Booking Summary
          </AppText>

          <AppText>
            Expert : {expert.name}
          </AppText>

          <AppText>
            Type : {type}
          </AppText>

          <AppText>
            Fee : ₹{expert.consultationFee}
          </AppText>
        </View>

        <AppButton
          title="Confirm Appointment"
          onPress={() =>
            router.push(
              "/(farmer)/expert-consultation/my-appointments"
            )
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
    paddingBottom: 40,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    marginBottom: 18,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
  },

  fee: {
    marginTop: 12,
    color: "#666",
  },

  price: {
    marginTop: 6,
    fontSize: 22,
    fontWeight: "700",
    color: "#2E7D32",
  },

  summary: {
    marginVertical: 24,
    padding: 18,
    backgroundColor: "#FFF",
    borderRadius: 12,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
});