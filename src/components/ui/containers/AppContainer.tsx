import React from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

interface AppContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
  statusBarStyle?: "light-content" | "dark-content";
}

export default function AppContainer({
  children,
  style,
  backgroundColor = "#F8F9FA",
  statusBarStyle = "dark-content",
}: AppContainerProps) {
  return (
    <>
      <StatusBar
        barStyle={statusBarStyle}
        backgroundColor={backgroundColor}
      />

      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor },
        ]}
      >
        <View style={[styles.content, style]}>
          {children}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
  },
});