import React from "react";
import {
  Image,
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import { Colors } from "@/theme";

import type {
  SettingsUser,
} from "../types";

interface Props {
  user: SettingsUser;
}

export default function SettingsUserCard({
  user,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <Image
        source={{
          uri:
            user.profileImage ||
            "https://i.pravatar.cc/200",
        }}
        style={styles.avatar}
      />

      <View style={styles.info}>
        <AppText style={styles.name}>
          {user.name}
        </AppText>

        <AppText>
          {user.mobile}
        </AppText>

        <AppText>
          {user.email}
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#EEE",
  },

  info: {
    flex: 1,
    marginLeft: 16,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 6,
  },
});