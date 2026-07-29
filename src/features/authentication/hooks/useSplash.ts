import { useEffect } from "react";
import { router } from "expo-router";

export default function useSplash() {
  useEffect(() => {
    console.log("Splash mounted");

    const timer = setTimeout(() => {
      console.log("Navigating...");
      router.replace("/(auth)/language");
    }, 10000);

    return () => {
      console.log("Splash unmounted");
      clearTimeout(timer);
    };
  }, []);
}