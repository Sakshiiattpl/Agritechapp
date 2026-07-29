import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  CropCalendar,
} from "../types";

interface Props {
  calendar: CropCalendar;
}

export default function CalendarHeroCard({
  calendar,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <AppText style={styles.crop}>
            🌾 {calendar.crop}
          </AppText>

          <AppText style={styles.season}>
            {calendar.season} Season
          </AppText>

          <View style={styles.stageRow}>
            <Ionicons
              name="leaf"
              size={18}
              color="#2E7D32"
            />

            <AppText style={styles.stage}>
              {calendar.currentStage}
            </AppText>
          </View>
        </View>

        <View style={styles.progressCircle}>
          <AppText style={styles.progress}>
            {calendar.progress}%
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 22,
    marginBottom: 20,
    backgroundColor: "#EAF7EA",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flex: 1,
  },

  crop: {
    fontSize: 24,
    fontWeight: "800",
  },

  season: {
    marginTop: 4,
    fontSize: 15,
    color: "#666",
  },

  stageRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },

  stage: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: "600",
  },

  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  progress: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
  },
});