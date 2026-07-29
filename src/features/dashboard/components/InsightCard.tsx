import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import { PersonalizedInsight } from "../types";

interface Props {
  item: PersonalizedInsight;
}

export default function InsightCard({ item }: Props) {
  const router = useRouter();

  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View
          style={[
            styles.iconWrap,
            { backgroundColor: item.iconBg },
          ]}
        >
          <Ionicons
            name={item.icon as any}
            size={22}
            color="#2E7D32"
          />
        </View>

        <View style={styles.textWrap}>
          <AppText style={styles.title}>
            {item.title}
          </AppText>

          <AppText style={styles.subtitle}>
            {item.subtitle}
          </AppText>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push(item.route as any)}
      >
        <AppText style={styles.buttonText}>
          {item.buttonLabel}
        </AppText>
      </TouchableOpacity>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    padding: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  textWrap: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    color: "#666",
  },

  button: {
    marginTop: 12,
    backgroundColor: "#2E7D32",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});