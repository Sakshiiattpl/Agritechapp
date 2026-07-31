import React from "react";

import {
  Linking,
  StyleSheet,
} from "react-native";

import {
  AppCard,
  AppButton,
  AppText,
} from "@/components/ui";

import type {
  ContactInfo,
} from "../types";

interface Props {
  contact: ContactInfo;
}

export default function ContactCard({
  contact,
}: Props) {
  return (
    <AppCard>
      <AppText style={styles.title}>
        Contact Information
      </AppText>

      <AppText style={styles.info}>
        Phone: {contact.phone}
      </AppText>

      <AppText style={styles.info}>
        Email: {contact.email}
      </AppText>

      <AppText style={styles.info}>
        Website: {contact.website}
      </AppText>

      <AppButton
        title="Call Support"
        onPress={() =>
          Linking.openURL(
            `tel:${contact.phone}`
          )
        }
      />

      <AppButton
        title="Email Support"
        style={styles.button}
        onPress={() =>
          Linking.openURL(
            `mailto:${contact.email}`
          )
        }
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  info: {
    marginBottom: 10,
    color: "#555",
  },

  button: {
    marginTop: 12,
  },
});