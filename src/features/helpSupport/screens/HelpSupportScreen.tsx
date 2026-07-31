import React from "react";

import {
  Alert,
  Linking,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppHeader,
  AppRefreshContainer,
} from "@/components/ui";

import {
  ContactCard,
  SupportCard,
} from "../components";

import useHelpSupport from "../hooks/useHelpSupport";

export default function HelpSupportScreen() {
  const {
    refreshing,
    refresh,
    supportOptions,
    contact,
  } = useHelpSupport();

  const handlePress = async (item: typeof supportOptions[number]) => {
    try {
      if (item.route) {
        router.push(item.route as any);
        return;
      }

      switch (item.action) {
        case "call":
          if (contact) {
            await Linking.openURL(`tel:${contact.phone}`);
          }
          break;

        case "email":
          if (contact) {
            await Linking.openURL(`mailto:${contact.email}`);
          }
          break;

        case "whatsapp":
          if (contact) {
            await Linking.openURL(
              `https://wa.me/${contact.whatsapp.replace(/\+/g, "")}`
            );
          }
          break;

        default:
          break;
      }
    } catch {
      Alert.alert(
        "Unable to open",
        "Please try again later."
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Help & Support"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {supportOptions.map((item) => (
          <SupportCard
            key={item.id}
            item={item}
            onPress={() => handlePress(item)}
          />
        ))}

        {contact && (
          <ContactCard
            contact={contact}
          />
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },
});