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
import {
  TouchableOpacity,
} from "react-native";
import type {
  FertilizerCrop,
} from "../types";


interface Props {
  item: FertilizerCrop;
  onPress?: () => void;
}

export default function FertilizerCard({
  item,
  onPress,
}: Props) {

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    >

    <AppCard style={styles.card}>

      <View style={styles.iconContainer}>

        <Ionicons
          name={item.icon}
          size={28}
          color="#43A047"
        />

      </View>


      <View style={styles.content}>

        <AppText style={styles.cropName}>
          {item.cropName}
        </AppText>


        <AppText style={styles.fertilizer}>
          {item.recommendedFertilizer}
        </AppText>


        <View style={styles.seasonRow}>

          <Ionicons
            name="calendar"
            size={15}
            color="#777"
          />

          <AppText style={styles.season}>
            {item.season}
          </AppText>

        </View>

      </View>


      <Ionicons
        name="chevron-forward"
        size={22}
        color="#999"
      />

    </AppCard>

    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },


  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },


  content: {
    flex: 1,
  },


  cropName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },


  fertilizer: {
    marginTop: 5,
    fontSize: 14,
    color: "#43A047",
    fontWeight: "600",
  },


  seasonRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },


  season: {
    marginLeft: 6,
    fontSize: 13,
    color: "#777",
  },

});