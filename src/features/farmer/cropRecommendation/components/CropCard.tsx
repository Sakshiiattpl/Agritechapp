import React from "react";

import {
  Image,
  Pressable,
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
  CropRecommendation,
} from "../types";

interface Props {
  item: CropRecommendation;

  onPress?: () => void;
}

export default function CropCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <Image
          source={{
            uri:
              item.image ||
              "https://via.placeholder.com/150",
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <AppText style={styles.title}>
            {item.cropName}
          </AppText>

          <AppText style={styles.subtitle}>
            {item.season}
          </AppText>

          <View style={styles.row}>
            <Ionicons
              name="water"
              size={16}
              color="#1565C0"
            />

            <AppText>
              {item.waterRequirement}
            </AppText>
          </View>

          <View style={styles.row}>
            <Ionicons
              name="time"
              size={16}
              color="#43A047"
            />

            <AppText>
              {item.duration}
            </AppText>
          </View>

          <View style={styles.score}>
            <AppText
              style={styles.scoreText}
            >
              {item.suitability}% Match
            </AppText>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles =
  StyleSheet.create({
    card: {
      flexDirection: "row",

      padding: 14,

      borderRadius: 18,

      marginBottom: 16,
    },

    image: {
      width: 90,

      height: 90,

      borderRadius: 12,
    },

    content: {
      flex: 1,

      marginLeft: 16,
    },

    title: {
      fontSize: 18,

      fontWeight: "700",
    },

    subtitle: {
      color: "#666",

      marginBottom: 10,
    },

    row: {
      flexDirection: "row",

      alignItems: "center",

      marginBottom: 6,

      gap: 6,
    },

    score: {
      marginTop: 8,

      backgroundColor:
        "#E8F5E9",

      alignSelf: "flex-start",

      paddingHorizontal: 10,

      paddingVertical: 4,

      borderRadius: 20,
    },

    scoreText: {
      color: "#2E7D32",

      fontWeight: "700",
    },
  });