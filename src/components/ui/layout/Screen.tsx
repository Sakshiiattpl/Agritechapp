import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

interface Props {
  children: React.ReactNode;
}

export default function Screen({ children }: Props) {
  const { width } = useWindowDimensions();

  const padding =
    width >= 1200
      ? 32
      : width >= 768
      ? 24
      : 16;

  return (
    <SafeAreaView style={styles.safe}>
      <SafeAreaView
        style={[
          styles.container,
          {
            paddingHorizontal: padding,
          },
        ]}
      >
        {children}
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    paddingTop: 50,
    paddingBottom: 50,
  },
});