import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppText,
} from "@/components/ui";

interface Props {
  userName: string;

  location: string;
}

export default function DashboardHeader({
  userName,
  location,
}: Props) {
  return (
    <View style={styles.container}>
      <View>
        <AppText style={styles.welcome}>
          Good Morning 👋
        </AppText>

        <AppText style={styles.name}>
          {userName}
        </AppText>

        <View style={styles.locationRow}>
          <Ionicons
            name="location"
            size={16}
            color="#43A047"
          />

          <AppText style={styles.location}>
            {location}
          </AppText>
        </View>
      </View>

      <View style={styles.avatar}>
        <Ionicons
          name="person"
          size={28}
          color="#FFFFFF"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 24,
  },

  welcome: {
    fontSize: 15,

    color: "#757575",
  },

  name: {
    fontSize: 28,

    fontWeight: "800",

    marginVertical: 6,
  },

  locationRow: {
    flexDirection: "row",

    alignItems: "center",
  },

  location: {
    marginLeft: 6,

    color: "#666",
  },

  avatar: {
    width: 54,

    height: 54,

    borderRadius: 27,

    backgroundColor: "#2E7D32",

    justifyContent: "center",

    alignItems: "center",
  },
});