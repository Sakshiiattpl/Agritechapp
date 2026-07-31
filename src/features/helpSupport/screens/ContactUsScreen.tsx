import React from "react";

import {
  Alert,
  Linking,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import useHelpSupport from "../hooks/useHelpSupport";

export default function ContactUsScreen() {
  const {
    contact,
    refreshing,
    refresh,
  } = useHelpSupport();

  const openCall = async () => {
    if (!contact) return;

    try {
      await Linking.openURL(
        `tel:${contact.phone}`
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to open dialer."
      );
    }
  };

  const openEmail = async () => {
    if (!contact) return;

    try {
      await Linking.openURL(
        `mailto:${contact.email}`
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to open email app."
      );
    }
  };

  const openWebsite = async () => {
    if (!contact) return;

    try {
      await Linking.openURL(
        contact.website
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to open website."
      );
    }
  };

  const openWhatsapp = async () => {
    if (!contact) return;

    try {
      await Linking.openURL(
        `https://wa.me/${contact.whatsapp.replace(
          /\+/g,
          ""
        )}`
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to open WhatsApp."
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Contact Us"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {contact && (
          <AppCard>
            <AppText style={styles.heading}>
              Contact Information
            </AppText>

            <AppText style={styles.label}>
              Phone
            </AppText>
            <AppText style={styles.value}>
              {contact.phone}
            </AppText>

            <AppText style={styles.label}>
              Email
            </AppText>
            <AppText style={styles.value}>
              {contact.email}
            </AppText>

            <AppText style={styles.label}>
              Website
            </AppText>
            <AppText style={styles.value}>
              {contact.website}
            </AppText>

            <AppButton
              title="Call Support"
              onPress={openCall}
            />

            <AppButton
              title="WhatsApp"
              style={styles.button}
              onPress={openWhatsapp}
            />

            <AppButton
              title="Email"
              style={styles.button}
              onPress={openEmail}
            />

            <AppButton
              title="Visit Website"
              style={styles.button}
              onPress={openWebsite}
            />
          </AppCard>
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

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    color: "#777",
    marginTop: 10,
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  button: {
    marginTop: 12,
  },
});