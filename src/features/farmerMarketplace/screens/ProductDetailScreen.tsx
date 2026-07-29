import React from "react";

import {
  Image,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

import useMarketplace from "../hooks/useMarketplace";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { products } = useMarketplace();

  const product =
    products.find((item) => item.id === id) ??
    products[0];

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <AppText>
            Product not found
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  const callFarmer = () => {
    Linking.openURL("tel:+919876543210");
  };

  const chatFarmer = () => {
    router.push(
      "/(farmer)/marketplace/chat" as never
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={
          styles.content
        }
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{
            uri:
              product.image ||
              "https://via.placeholder.com/500",
          }}
          style={styles.image}
        />

        <AppCard style={styles.card}>
          <View style={styles.row}>
            <AppText style={styles.title}>
              {product.name}
            </AppText>

            {product.verified && (
              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#2E7D32"
              />
            )}
          </View>

          <AppText style={styles.price}>
            ₹{product.price}/{product.unit}
          </AppText>

          <View style={styles.infoRow}>
            <Ionicons
              name="cube-outline"
              size={18}
              color="#666"
            />

            <AppText>
              {product.quantity}{" "}
              {product.unit}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color="#666"
            />

            <AppText>
              {product.location}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="person-outline"
              size={18}
              color="#666"
            />

            <AppText>
              {product.farmer}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="star"
              size={18}
              color="#F9A825"
            />

            <AppText>
              {product.rating} Rating
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Description
          </AppText>

          <AppText style={styles.description}>
            Fresh premium quality crop harvested
            directly from the farm. Carefully
            sorted and packed to ensure excellent
            quality for buyers.
          </AppText>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Farmer Information
          </AppText>

          <View style={styles.infoRow}>
            <Ionicons
              name="person-circle"
              size={22}
              color="#2E7D32"
            />

            <AppText>
              {product.farmer}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location"
              size={20}
              color="#2E7D32"
            />

            <AppText>
              {product.location}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="shield-checkmark"
              size={20}
              color="#2E7D32"
            />

            <AppText>
              Verified Farmer
            </AppText>
          </View>
        </AppCard>

        <View style={styles.buttonRow}>
          <AppButton
            title="Call Farmer"
            onPress={callFarmer}
            style={styles.button}
          />

          <AppButton
            title="Chat"
            variant="outline"
            onPress={chatFarmer}
            style={styles.button}
          />
        </View>

        <AppButton
          title="Buy Now"
          onPress={() =>
            router.push(
              "/(farmer)/marketplace/checkout" as never
            )
          }
        />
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
    paddingBottom: 40,
  },

  image: {
    width: "100%",
    height: 260,
    backgroundColor: "#EEE",
  },

  card: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
  },

  price: {
    marginTop: 10,
    fontSize: 22,
    color: "#2E7D32",
    fontWeight: "700",
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  description: {
    color: "#666",
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    gap: 10,
  },

  buttonRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
    gap: 12,
  },

  button: {
    flex: 1,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});