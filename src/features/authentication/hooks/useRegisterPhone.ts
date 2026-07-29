import { useState } from "react";
import { router } from "expo-router";

export default function useRegisterPhone() {
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onContinue = async () => {
    if (mobile.trim().length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // TODO: replace with actual "check/create user" API call
      await new Promise((resolve) => setTimeout(resolve, 600));

      router.push({
        pathname: "/(auth)/app-auth-register-details",
        params: { mobile },
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { mobile, setMobile, loading, error, onContinue };
}