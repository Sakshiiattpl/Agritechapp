import React from "react";
import {
  Text,
  TextProps,
  StyleSheet,
  TextStyle,
  StyleProp,
} from "react-native";

import { Colors, Typography } from "@/theme";

export interface AppTextProps extends TextProps {
  children: React.ReactNode;

  size?: keyof typeof Typography.fontSize;

  weight?: keyof typeof Typography.fontWeight;

  color?: string;

  align?: TextStyle["textAlign"];

  style?: StyleProp<TextStyle>;

  numberOfLines?: number;
}

export default function AppText({
  children,

  size = "md",

  weight = "regular",

  color = Colors.textPrimary,

  align = "left",

  style,

  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[
        styles.text,

        {
          color,

          fontSize: Typography.fontSize[size],

          fontWeight: Typography.fontWeight[weight],

          textAlign: align,

          lineHeight:
            Typography.lineHeight[size] ??
            Typography.fontSize[size] * 1.4,
        },

        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    includeFontPadding: false,
  },
});