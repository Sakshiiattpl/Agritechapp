import { router } from "expo-router";

import { Platform } from "react-native";

export default function useWelcome() {
  function continueWithMobile() {
    router.push("/(auth)/login");
  }

  async function continueWithGoogle() {
    console.log(
      "Google Login Coming Soon"
    );
  }

  async function continueWithApple() {
    if (Platform.OS !== "ios") {
      return;
    }

    console.log(
      "Apple Login Coming Soon"
    );
  }

  function continueAsGuest() {
    router.replace("/");
  }

  return {
    continueWithMobile,

    continueWithGoogle,

    continueWithApple,

    continueAsGuest,

    isIOS:
      Platform.OS === "ios",
  };
}