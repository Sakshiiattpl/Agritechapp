import React from "react";

import {
  StatusBar,
} from "expo-status-bar";

import {
  useColorScheme,
} from "react-native";

import {
  useAppSelector,
} from "@/redux/hooks/hooks";


interface Props {
  children: React.ReactNode;
}


export default function ThemeProvider({
  children,
}: Props) {

  const systemTheme = useColorScheme();


  const selectedTheme = useAppSelector(
    state => state.theme?.mode ?? "system"
  );


  const isDark =
    selectedTheme === "system"
      ? systemTheme === "dark"
      : selectedTheme === "dark";


  return (
    <>
      <StatusBar
        style={
          isDark
            ? "light"
            : "dark"
        }
      />

      {children}
    </>
  );
}