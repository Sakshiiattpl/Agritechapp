import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";

export default function useRegisterDetails() {
  const { mobile } = useLocalSearchParams<{ mobile: string }>();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onContinue = async () => {
    if (!fullName.trim() || !email.trim() || !state.trim() || !district.trim()) {
      setError("Please fill in all fields to continue");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // TODO: replace with actual "save profile details" API call
      await new Promise((resolve) => setTimeout(resolve, 600));

      // Next step in the reference flow is AUTH-011 User Type Selection.
      router.push("/(auth)/usertype");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    mobile,
    fullName,
    setFullName,
    email,
    setEmail,
    state,
    setState,
    district,
    setDistrict,
    loading,
    error,
    onContinue,
  };
}