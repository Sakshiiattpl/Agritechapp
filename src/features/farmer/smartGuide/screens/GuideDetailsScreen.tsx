import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import {
  AppContainer,
  AppHeader,
  AppText,
  AppButton,
} from "@/components/ui";

import { Colors, Radius, Spacing } from "@/theme";

export default function GuideDetailsScreen() {
  const { title, description } = useLocalSearchParams<{
    title?: string;
    description?: string;
  }>();

  return (
    <AppContainer>
      <AppHeader
        title="Guide Details"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200",
          }}
          style={styles.image}
        />

        <View style={styles.card}>
          <AppText
            size="xl"
            weight="bold"
          >
            {title ?? "Smart Farming Guide"}
          </AppText>

          <AppText
            size="md"
            color={Colors.textSecondary}
            style={styles.space}
          >
            {description ??
              "Detailed information about farming practices, crop management and recommendations."}
          </AppText>
        </View>

        <View style={styles.card}>
          <AppText
            size="lg"
            weight="semiBold"
          >
            Recommended Steps
          </AppText>

          <AppText style={styles.step}>
            • Prepare the soil before sowing.
          </AppText>

          <AppText style={styles.step}>
            • Use certified quality seeds.
          </AppText>

          <AppText style={styles.step}>
            • Apply fertilizer as recommended.
          </AppText>

          <AppText style={styles.step}>
            • Irrigate according to crop stage.
          </AppText>

          <AppText style={styles.step}>
            • Monitor pests and diseases regularly.
          </AppText>
        </View>

        <View style={styles.card}>
          <AppText
            size="lg"
            weight="semiBold"
          >
            Benefits
          </AppText>

          <AppText style={styles.step}>
            ✓ Better crop yield
          </AppText>

          <AppText style={styles.step}>
            ✓ Improved soil health
          </AppText>

          <AppText style={styles.step}>
            ✓ Reduced farming cost
          </AppText>

          <AppText style={styles.step}>
            ✓ Higher profitability
          </AppText>
        </View>

        <AppButton
          title="Start Farming Plan"
          onPress={() => {}}
          style={styles.button}
        />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.md,
    paddingBottom: 40,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: Radius.card,
    marginBottom: Spacing.md,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.card,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  space: {
    marginTop: Spacing.sm,
  },

  step: {
    marginTop: Spacing.sm,
  },

  button: {
    marginTop: Spacing.md,
  },
});