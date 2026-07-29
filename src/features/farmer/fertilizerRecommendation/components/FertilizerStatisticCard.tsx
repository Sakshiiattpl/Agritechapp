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
  FertilizerStatistic,
} from "../types";


interface Props {
  item: FertilizerStatistic;
}


export default function FertilizerStatisticCard({
  item,
}: Props) {

  return (
    <AppCard style={styles.card}>

      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: `${item.color}20`,
          },
        ]}
      >

        <Ionicons
          name={item.icon}
          size={24}
          color={item.color}
        />

      </View>


      <AppText style={styles.value}>
        {item.value}
      </AppText>


      <AppText style={styles.title}>
        {item.title}
      </AppText>

    </AppCard>
  );
}


const styles = StyleSheet.create({

  card: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderRadius: 18,
    margin: 6,
    minHeight: 130,
  },


  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },


  value: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },


  title: {
    marginTop: 6,
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    fontWeight: "600",
  },

});