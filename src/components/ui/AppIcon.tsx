import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/theme";

export interface AppIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
}

export default function AppIcon({
  name,
  size = 24,
  color = Colors.primary,
}: AppIconProps) {
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
    />
  );
}