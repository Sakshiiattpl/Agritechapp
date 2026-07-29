import React from "react";
import { Pressable, StyleSheet, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";

import type { CropProduct } from "../types";

interface Props {
  item: CropProduct;
  onPress: () => void;
}

export default function ProductCard({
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
              "https://via.placeholder.com/120",
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <View style={styles.row}>
            <AppText style={styles.title}>
              {item.name}
            </AppText>

            {item.verified && (
              <Ionicons
                name="checkmark-circle"
                color="#2E7D32"
                size={18}
              />
            )}
          </View>

          <AppText style={styles.location}>
            📍 {item.location}
          </AppText>

          <AppText style={styles.farmer}>
            👨‍🌾 {item.farmer}
          </AppText>

          <View style={styles.bottom}>
            <AppText style={styles.price}>
              ₹{item.price}/{item.unit}
            </AppText>

            <View style={styles.rating}>
              <Ionicons
                name="star"
                size={15}
                color="#F9A825"
              />

              <AppText>{item.rating}</AppText>
            </View>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginBottom: 16,
    overflow: "hidden",
  },
  image: {
    width: 110,
    height: 110,
  },
  content: {
    flex: 1,
    padding: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  location: {
    marginTop: 8,
    color: "#666",
  },
  farmer: {
    marginTop: 4,
    color: "#666",
  },
  bottom: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  price: {
    fontWeight: "700",
    color: "#2E7D32",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});