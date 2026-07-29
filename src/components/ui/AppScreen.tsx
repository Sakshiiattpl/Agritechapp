import React from "react";
import {
  SafeAreaView,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";

export interface AppScreenProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  useSafeArea?: boolean;
}

export default function AppScreen({
  children,
  style,
  useSafeArea = true,
}: AppScreenProps) {
  if (useSafeArea) {
    return (
      <SafeAreaView style={[styles.container, style]}>
        {children}
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});