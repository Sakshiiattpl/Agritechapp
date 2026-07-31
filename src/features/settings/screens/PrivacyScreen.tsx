import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

export default function PrivacyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Privacy Policy"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard>
          <AppText style={styles.heading}>
            Privacy Policy
          </AppText>

          <AppText style={styles.text}>
            ATTPL Agritech respects your privacy and is
            committed to protecting your personal information.
            This application collects only the information
            required to provide agricultural services and
            improve your experience.
          </AppText>

          <AppText style={styles.subHeading}>
            Information We Collect
          </AppText>

          <AppText style={styles.text}>
            • Name and contact details{"\n"}
            • Farm and crop information{"\n"}
            • Device information{"\n"}
            • Location (only when permission is granted)
          </AppText>

          <AppText style={styles.subHeading}>
            How We Use Your Data
          </AppText>

          <AppText style={styles.text}>
            Your information is used to provide weather
            advisories, government scheme recommendations,
            marketplace services, AI assistance, and other
            farming-related features.
          </AppText>

          <AppText style={styles.subHeading}>
            Data Security
          </AppText>

          <AppText style={styles.text}>
            We use reasonable security measures to protect
            your data. Sensitive information is handled
            securely and is never shared without your consent,
            except where required by law.
          </AppText>

          <AppText style={styles.subHeading}>
            Contact
          </AppText>

          <AppText style={styles.text}>
            Email: support@attplgroup.com{"\n"}
            Website: www.attplgroup.com
          </AppText>
        </AppCard>
      </ScrollView>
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
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },

  subHeading: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 8,
  },

  text: {
    fontSize: 15,
    lineHeight: 24,
    color: "#555",
  },
});