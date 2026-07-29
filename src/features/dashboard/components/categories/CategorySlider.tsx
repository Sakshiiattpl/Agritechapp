import React, { useRef, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Platform,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";
import CategoryItem from "./CategoryItem";

import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from "@/theme/theme";

const CATEGORIES = [
  { id: "1", title: "Crop", icon: "leaf-outline", color: "#4CAF50", route: "/smart-guide/crop-advisory" },
  { id: "2", title: "Weather", icon: "partly-sunny-outline", color: "#03A9F4", route: "/weatherAdvisory" },
  { id: "3", title: "Market", icon: "storefront-outline", color: "#FF9800", route: "/marketplace" },
  { id: "4", title: "AI", icon: "sparkles-outline", color: "#8E24AA", route: "/ai" },
  { id: "5", title: "Soil", icon: "flask-outline", color: "#795548", route:  "/soilHealth/soil-health" },
  { id: "6", title: "Expert", icon: "people-outline", color: "#009688", route: "/services/expert" },
  { id: "7", title: "Finance", icon: "wallet-outline", color: "#F44336", route: "/services/finance" },
  { id: "8", title: "Equipment", icon: "construct-outline", color: "#607D8B", route: "/services/equipment" },
];

const isWeb = Platform.OS === "web";

export default function CategorySlider() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  // --- Web-only mouse drag-to-scroll state ---
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const didDrag = useRef(false);

  const handlePress = (route: string) => {
    // Agar drag hua tha to click/navigate mat karo
    if (didDrag.current) {
      didDrag.current = false;
      return;
    }
    router.push(route as any);
  };

  // Web ke liye mouse handlers (native pe ye chalenge hi nahi)
  const webHandlers = isWeb
    ? {
        onMouseDown: (e: any) => {
          isDragging.current = true;
          didDrag.current = false;
          startX.current = e.nativeEvent.pageX ?? e.pageX;
          // @ts-ignore - web-only API on the scroll node
          const node = scrollRef.current?.getScrollableNode?.();
          scrollStart.current = node ? node.scrollLeft : 0;
        },
        onMouseMove: (e: any) => {
          if (!isDragging.current) return;
          const currentX = e.nativeEvent.pageX ?? e.pageX;
          const delta = currentX - startX.current;

          if (Math.abs(delta) > 5) didDrag.current = true;

          // @ts-ignore
          const node = scrollRef.current?.getScrollableNode?.();
          if (node) {
            node.scrollLeft = scrollStart.current - delta;
          }
        },
        onMouseUp: () => {
          isDragging.current = false;
        },
        onMouseLeave: () => {
          isDragging.current = false;
        },
      }
    : {};

  return (
    <View style={styles.container}>
      <AppText style={styles.title}>Explore Services</AppText>

      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        nestedScrollEnabled
        // @ts-ignore - web-only style, harmless on native
        style={isWeb ? { cursor: isDragging.current ? "grabbing" : "grab", userSelect: "none" } : undefined}
        {...webHandlers}
      >
        {CATEGORIES.map((item) => (
          <CategoryItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            color={item.color}
            onPress={() => handlePress(item.route)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  list: {
    paddingHorizontal: 20,
  },
});