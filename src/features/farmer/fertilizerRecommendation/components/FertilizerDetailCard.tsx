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


export default function FertilizerDetailCard({
  recommendation,
}: Props) {

  return (
    <AppCard style={styles.card}>

      <AppText style={styles.title}>
        Fertilizer Details
      </AppText>


      <View style={styles.row}>

        <Ionicons
          name="leaf"
          size={20}
          color="#43A047"
        />

        <View style={styles.content}>

          <AppText style={styles.label}>
            Fertilizer
          </AppText>

          <AppText style={styles.value}>
            {recommendation.fertilizerName}
          </AppText>

        </View>

      </View>



      <View style={styles.row}>

        <Ionicons
          name="flask"
          size={20}
          color="#FB8C00"
        />

        <View style={styles.content}>

          <AppText style={styles.label}>
            Type
          </AppText>

          <AppText style={styles.value}>
            {recommendation.type}
          </AppText>

        </View>

      </View>



      <View style={styles.row}>

        <Ionicons
          name="cube"
          size={20}
          color="#1E88E5"
        />

        <View style={styles.content}>

          <AppText style={styles.label}>
            Quantity
          </AppText>

          <AppText style={styles.value}>
            {recommendation.quantity}
          </AppText>

        </View>

      </View>



      <View style={styles.row}>

        <Ionicons
          name="time"
          size={20}
          color="#8E24AA"
        />

        <View style={styles.content}>

          <AppText style={styles.label}>
            Application Time
          </AppText>

          <AppText style={styles.value}>
            {recommendation.applicationTime}
          </AppText>

        </View>

      </View>



      <View style={styles.row}>

        <Ionicons
          name="repeat"
          size={20}
          color="#2E7D32"
        />

        <View style={styles.content}>

          <AppText style={styles.label}>
            Frequency
          </AppText>

          <AppText style={styles.value}>
            {recommendation.frequency}
          </AppText>

        </View>

      </View>

    </AppCard>
  );
}


const styles = StyleSheet.create({

  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 18,
  },


  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 18,
    color: "#222",
  },


  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },


  content: {
    marginLeft: 14,
    flex: 1,
  },


  label: {
    fontSize: 13,
    color: "#777",
    fontWeight: "600",
  },


  value: {
    marginTop: 4,
    fontSize: 16,
    color: "#222",
    fontWeight: "700",
  },

});