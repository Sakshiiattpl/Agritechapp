import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  onCamera?: () => void;

  onGallery?: () => void;
}

export default function ScanCropCard({
  onCamera,
  onGallery,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="camera"
          size={44}
          color="#43A047"
        />
      </View>

      <AppText style={styles.title}>
        AI Disease Scanner
      </AppText>

      <AppText style={styles.description}>
        Capture or upload a crop image to identify pests,
        diseases, nutrient deficiencies, and receive
        treatment recommendations instantly.
      </AppText>

      <AppButton
        title="Open Camera"
        onPress={onCamera}
        style={styles.button}
      />

      <View style={styles.galleryButton}>
        <AppButton
          title="Choose From Gallery"
          onPress={onGallery}
          variant="outline"
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,

    borderRadius: 20,

    alignItems: "center",

    marginVertical: 18,

    backgroundColor: "#F5FBF5",
  },

  iconContainer: {
    width: 82,

    height: 82,

    borderRadius: 41,

    backgroundColor: "#E8F5E9",

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 18,
  },

  title: {
    fontSize: 22,

    fontWeight: "800",

    marginBottom: 10,

    textAlign: "center",
  },

  description: {
    textAlign: "center",

    color: "#666",

    lineHeight: 22,

    marginBottom: 24,
  },

  button: {
    width: "100%",
  },

  galleryButton: {
    width: "100%",

    marginTop: 12,
  },
});