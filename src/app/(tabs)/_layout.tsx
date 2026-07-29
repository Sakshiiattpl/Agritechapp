import React from "react";

import { Tabs } from "expo-router";

import {
  Ionicons,
} from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor:
          "#2E7D32",

        tabBarInactiveTintColor:
          "#888",

        tabBarStyle: {
          height: 65,

          paddingBottom: 8,

          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="farmer"
        options={{
          title: "Farmer",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="leaf"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="marketplace"
        options={{
          title: "Market",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="storefront"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="ai"
        options={{
          title: "AI",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="sparkles"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="person"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}