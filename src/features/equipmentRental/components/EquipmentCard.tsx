import React from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

import type { Equipment } from "../types";

interface Props {
  item: Equipment;
  onPress: () => void;
}

export default function EquipmentCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.row}>
          <View style={styles.image}>
            <Ionicons
              name="construct"
              size={42}
              color="#2E7D32"
            />
          </View>

          <View style={styles.content}>
            <View style={styles.header}>
              <AppText style={styles.title}>
                {item.name}
              </AppText>

              <AppBadge
                label={
                  item.available
                    ? "Available"
                    : "Booked"
                }
                variant={
                  item.available
                    ? "success"
                    : "warning"
                }
                size="small"
              />
            </View>

            <AppText style={styles.owner}>
              Owner : {item.owner}
            </AppText>

            <AppText style={styles.location}>
              📍 {item.location}
            </AppText>

            <View style={styles.bottom}>
              <AppText style={styles.price}>
                ₹{item.pricePerDay}/day
              </AppText>

              <View style={styles.rating}>
                <Ionicons
                  name="star"
                  color="#F9A825"
                  size={16}
                />

                <AppText>
                  {item.rating}
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: "#F1F8E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10,
  },

  owner: {
    marginTop: 6,
  },

  location: {
    marginTop: 4,
    color: "#777",
  },

  bottom: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    color: "#2E7D32",
    fontWeight: "700",
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});