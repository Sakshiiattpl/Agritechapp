import React from "react";

import {
  Animated,
  StyleSheet,
  ViewStyle,
  DimensionValue,
} from "react-native";


interface Props {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: ViewStyle;
}

export default function AppSkeleton({
  width = "100%",
  height = 18,
  radius = 10,
  style,
}: Props) {
  const opacity =
    React.useRef(
      new Animated.Value(0.4)
    ).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,

          duration: 700,

          useNativeDriver: true,
        }),

        Animated.timing(opacity, {
          toValue: 0.4,

          duration: 700,

          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,

          height,

          borderRadius: radius,

          opacity,
        },
        style,
      ]}
    />
  );
}

const styles =
  StyleSheet.create({
    skeleton: {
      backgroundColor: "#E5E7EB",
    },
  });