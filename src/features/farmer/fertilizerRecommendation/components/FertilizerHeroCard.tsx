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
  FertilizerRecommendation,
} from "../types";


interface Props {
  recommendation: FertilizerRecommendation;
}


export default function FertilizerHeroCard({
  recommendation,
}: Props) {

  const statusColor =
    recommendation.status === "Recommended"
      ? "#43A047"
      : recommendation.status === "Applied"
      ? "#1E88E5"
      : "#FB8C00";


  return (
    <AppCard style={styles.card}>

      <View style={styles.row}>

        <View style={styles.content}>

          <AppText style={styles.title}>
            🌱 Fertilizer Recommendation
          </AppText>


          <AppText style={styles.crop}>
            {recommendation.crop}
          </AppText>


          <AppText style={styles.name}>
            {recommendation.fertilizerName}
          </AppText>


          <AppText style={styles.type}>
            {recommendation.type}
          </AppText>


          <View style={styles.infoRow}>

            <Ionicons
              name="leaf"
              size={16}
              color="#43A047"
            />

            <AppText style={styles.info}>
              Soil: {recommendation.soilType}
            </AppText>

          </View>


          <View style={styles.infoRow}>

            <Ionicons
              name="flask"
              size={16}
              color="#FB8C00"
            />

            <AppText style={styles.info}>
              Quantity: {recommendation.quantity}
            </AppText>

          </View>


          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: `${statusColor}20`,
              },
            ]}
          >

            <AppText
              style={[
                styles.statusText,
                {
                  color: statusColor,
                },
              ]}
            >
              {recommendation.status}
            </AppText>

          </View>

        </View>



        <View style={styles.circle}>

          <Ionicons
            name="nutrition"
            size={30}
            color="#FFFFFF"
          />


          <AppText style={styles.circleText}>
            {recommendation.frequency}
          </AppText>


          <AppText style={styles.circleLabel}>
            Schedule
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
    backgroundColor: "#E8F5E9",
    marginBottom: 20,
  },


  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },


  content: {
    flex: 1,
    marginRight: 16,
  },


  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },


  crop: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: "700",
    color: "#444",
  },


  name: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "700",
    color: "#2E7D32",
  },


  type: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },


  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },


  info: {
    marginLeft: 8,
    fontSize: 14,
    color: "#555",
  },


  statusBadge: {
    alignSelf: "flex-start",
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },


  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },


  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#43A047",
    justifyContent: "center",
    alignItems: "center",
  },


  circleText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 4,
  },


  circleLabel: {
    color: "#FFFFFF",
    fontSize: 10,
    marginTop: 2,
  },

});