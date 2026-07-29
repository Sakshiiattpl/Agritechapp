import React from "react";

import {
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import {
  useLocalSearchParams,
} from "expo-router";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  NOTIFICATIONS,
} from "../data/notification.data";

export default function NotificationDetailScreen() {
  const { id } =
    useLocalSearchParams();

  const notification =
    NOTIFICATIONS.find(
      (item) =>
        item.id === id
    );

  if (!notification) {
    return (
      <SafeAreaView
        style={styles.container}
      >
        <AppHeader
          title="Notification"
          showBackButton
        />

        <View style={styles.empty}>
          <AppText>
            Notification not found
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
    >
      <AppHeader
        title="Notification"
        showBackButton
      />

      <View style={styles.content}>
        <AppCard>
          <View style={styles.icon}>
            <Ionicons
              name={notification.icon}
              size={34}
              color={
                notification.color
              }
            />
          </View>

          <AppText
            style={styles.title}
          >
            {notification.title}
          </AppText>

          <AppText
            style={styles.category}
          >
            {
              notification.category
            }
          </AppText>

          <AppText
            style={styles.message}
          >
            {
              notification.message
            }
          </AppText>

          <AppText
            style={styles.time}
          >
            {notification.date}
            {" • "}
            {notification.time}
          </AppText>
        </AppCard>
      </View>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F7F8FA",
    },

    content: {
      padding: 20,
    },

    empty: {
      flex: 1,
      justifyContent:
        "center",
      alignItems: "center",
    },

    icon: {
      alignItems: "center",
      marginBottom: 20,
    },

    title: {
      fontSize: 22,
      fontWeight: "700",
      textAlign: "center",
    },

    category: {
      marginTop: 8,
      textAlign: "center",
      color: "#2E7D32",
      fontWeight: "600",
    },

    message: {
      marginTop: 24,
      lineHeight: 24,
      textAlign: "center",
    },

    time: {
      marginTop: 24,
      textAlign: "center",
      color: "#777",
    },
  });