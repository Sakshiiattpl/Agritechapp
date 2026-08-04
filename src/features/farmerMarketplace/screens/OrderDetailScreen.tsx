import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

import useMarketplace from "../hooks/useMarketplace";

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { orders } = useMarketplace();

  const order =
    orders.find((i) => i.id === id) ??
    orders[0];

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <AppText>Order not found</AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
      >
        <AppCard style={styles.card}>
          <AppText style={styles.title}>
            {order.product}
          </AppText>

          <AppText style={styles.price}>
            ₹{order.amount}
          </AppText>

          <View style={styles.row}>
            <Ionicons
              name="person"
              size={18}
              color="#2E7D32"
            />

            <AppText>
              Buyer : {order.buyer}
            </AppText>
          </View>

          <View style={styles.row}>
            <Ionicons
              name="cube-outline"
              size={18}
              color="#2E7D32"
            />

            <AppText>
              Qty : {order.quantity}
            </AppText>
          </View>

          <View style={styles.row}>
            <Ionicons
              name="location"
              size={18}
              color="#2E7D32"
            />

            <AppText>
              {order.address}
            </AppText>
          </View>


          <View style={styles.row}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#2E7D32"
            />

            <AppText>
              {order.status}
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Order Timeline
          </AppText>

          <AppText>
            ✓ Order Confirmed
          </AppText>

          <AppText>
            ✓ Payment Received
          </AppText>

          <AppText>
            • Ready For Pickup
          </AppText>

          <AppText>
            • Delivered
          </AppText>
        </AppCard>

        <AppButton
          title="Contact Buyer"
          onPress={() => {}}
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
    padding: 20,
    paddingBottom: 40,
  },

  card: {
    padding: 18,
    marginBottom: 18,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  price: {
    marginVertical: 10,
    fontSize: 22,
    color: "#2E7D32",
    fontWeight: "700",
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
});