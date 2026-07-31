import { Stack } from "expo-router";
import { useWindowDimensions } from "react-native";

export default function AuthLayout() {
  const { width } = useWindowDimensions();

  const padding =
    width >= 1024 ? 32 :
    width >= 768 ? 24 :
    16;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: "#fff",
          paddingHorizontal: padding,
        },
      }}
    />
  );
}