import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

import type { Expert } from "../types";

interface Props {
  expert: Expert;
  onPress: () => void;
}

export default function ExpertCard({
  expert,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={40}
              color="#2E7D32"
            />
          </View>

          <View style={styles.content}>
            <View style={styles.header}>
              <AppText style={styles.name}>
                {expert.name}
              </AppText>

              <AppBadge
                label={
                  expert.available
                    ? "Available"
                    : "Offline"
                }
                variant={
                  expert.available
                    ? "success"
                    : "gray"
                }
                size="small"
              />
            </View>

            <AppText>
              {expert.specialization}
            </AppText>

            <AppText>
              {expert.qualification}
            </AppText>

            <AppText>
              {expert.experience} Years Experience
            </AppText>

            <View style={styles.bottom}>
              <AppText style={styles.price}>
                ₹{expert.consultationFee}
              </AppText>

              <View style={styles.rating}>
                <Ionicons
                  name="star"
                  size={16}
                  color="#F9A825"
                />

                <AppText>
                  {expert.rating}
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

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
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

  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
  },

  bottom: {
    marginTop: 10,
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