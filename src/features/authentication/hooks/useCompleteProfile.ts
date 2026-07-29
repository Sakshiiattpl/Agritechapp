import { useState } from "react";
import { router } from "expo-router";

export interface ProfileChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  // Where tapping this row should take the user to fill/edit that section.
  route: string;
}

export default function useCompleteProfile() {
  // TODO: hydrate `completed` flags from actual registration state
  // (e.g. Redux/profile store) instead of hardcoding true here.
  const [items] = useState<ProfileChecklistItem[]>([
    {
      id: "profile-info",
      label: "Profile Information",
      completed: true,
      route: "/(auth)/register-details",
    },
    {
      id: "farm-details",
      label: "Farm Details",
      completed: true,
      route: "/(auth)/farm-details",
    },
    {
      id: "preferences",
      label: "Preferences",
      completed: true,
      route: "/(auth)/preferences",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const onEditItem = (route: string) => {
    router.push(route as any);
  };

  const onComplete = async () => {
    setLoading(true);

    try {
      // TODO: replace with actual "finish onboarding" API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      router.replace("/(tabs)");
    } finally {
      setLoading(false);
    }
  };

  return { items, loading, onEditItem, onComplete };
}