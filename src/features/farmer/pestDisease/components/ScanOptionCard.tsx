import React from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  title: string;

  subtitle?: string;

  icon: keyof typeof Ionicons.glyphMap;

  onPress: () => void;
}

export default function ScanOptionCard({
  title,
  subtitle,
  icon,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.left}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={icon}
              size={26}
              color="#2E7D32"
            />
          </View>

          <View style={styles.textContainer}>
            <AppText style={styles.title}>
              {title}
            </AppText>

            {!!subtitle && (
              <AppText style={styles.subtitle}>
                {subtitle}
              </AppText>
            )}
          </View>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color="#BDBDBD"
        />
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    padding: 18,

    borderRadius: 18,

    marginBottom: 16,
  },

  left: {
    flexDirection: "row",

    alignItems: "center",

    flex: 1,
  },

  iconContainer: {
    width: 54,

    height: 54,

    borderRadius: 27,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 16,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 17,

    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,

    fontSize: 13,

    color: "#757575",
  },
});