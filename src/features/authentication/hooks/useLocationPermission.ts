import { useState } from "react";
import { router } from "expo-router";
import * as Location from "expo-location";

export const LOCATION_OPTIONS = [
  { id: "always", title: "While Using the App" },
  { id: "once", title: "Only This Time" },
  { id: "deny", title: "Don't Allow" },
];

export default function useLocationPermission() {
  const [selected, setSelected] = useState("always");
  const [loading, setLoading] = useState(false);

  const onConfirm = async () => {
    setLoading(true);

    try {
      if (selected !== "deny") {
        // Both "While Using the App" and "Only This Time" map to the
        // OS foreground permission prompt — the OS itself distinguishes
        // "Allow Once" vs "Allow While Using App" in its native dialog.
        await Location.requestForegroundPermissionsAsync();
      }

      // Next step in the reference flow is AUTH-014 Success & Welcome.
      router.push("/(auth)/success");
    } finally {
      setLoading(false);
    }
  };

  return {
    options: LOCATION_OPTIONS,
    selected,
    setSelected,
    loading,
    onConfirm,
  };
}