import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface Props {
  crop: string;
  health: number;
  moisture: number;
  nitrogen: string;
  harvest: string;
  onPress?: () => void;
}

function StatCard({
  icon,
  color,
  title,
  value,
}: any) {
  return (
    <View style={styles.statCard}>
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: color,
          },
        ]}
      >
        <Ionicons
          name={icon}
          color="#FFF"
          size={18}
        />
      </View>

      <AppText style={styles.statTitle}>
        {title}
      </AppText>

      <AppText style={styles.statValue}>
        {value}
      </AppText>
    </View>
  );
}

export default function FarmHealthCard({
  crop,
  health,
  moisture,
  nitrogen,
  harvest,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={styles.header}>
        <View>
          <AppText style={styles.heading}>
            My Farm
          </AppText>

          <AppText style={styles.crop}>
            🌾 {crop}
          </AppText>
        </View>

        <Ionicons
          name="chevron-forward-circle"
          size={28}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.grid}>
        <StatCard
          icon="heart"
          color="#4CAF50"
          title="Health"
          value={`${health}%`}
        />

        <StatCard
          icon="water"
          color="#2196F3"
          title="Moisture"
          value={`${moisture}%`}
        />

        <StatCard
          icon="leaf"
          color="#8BC34A"
          title="Nitrogen"
          value={nitrogen}
        />

        <StatCard
          icon="calendar"
          color="#FF9800"
          title="Harvest"
          value={harvest}
        />
      </View>

      <View style={styles.footer}>
        <Ionicons
          name="sparkles"
          size={18}
          color="#2E7D32"
        />

        <AppText style={styles.footerText}>
          AI recommends light irrigation today.
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 5,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
  },

  crop: {
    marginTop: 4,
    color: "#666",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },

  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  statTitle: {
    color: "#777",
    fontSize: 12,
  },

  statValue: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: "700",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
  },

  footerText: {
    marginLeft: 8,
    color: "#2E7D32",
    flex: 1,
    fontWeight: "600",
  },
});