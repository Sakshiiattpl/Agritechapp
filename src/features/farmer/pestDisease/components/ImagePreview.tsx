import React from "react";

import {
  Image,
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

interface Props {
  image: string;
}

export default function ImagePreview({
  image,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name="image"
          size={20}
          color="#2E7D32"
        />

        <AppText style={styles.title}>
          Selected Image
        </AppText>
      </View>

      <Image
        source={{ uri: image }}
        style={styles.image}
        resizeMode="cover"
      />

      <AppText style={styles.note}>
        Ensure the leaf is clearly visible for better AI
        disease detection.
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,

    borderRadius: 18,

    marginBottom: 20,
  },

  header: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 14,
  },

  title: {
    fontSize: 16,

    fontWeight: "700",

    marginLeft: 8,
  },

  image: {
    width: "100%",

    height: 220,

    borderRadius: 14,

    backgroundColor: "#F5F5F5",
  },

  note: {
    marginTop: 12,

    color: "#757575",

    fontSize: 13,

    lineHeight: 20,
  },
});