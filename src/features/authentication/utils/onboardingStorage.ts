import { getBoolean, setBoolean } from "@/storage/storage";
import { StorageKeys } from "@/storage/keys";

export async function completeOnboarding() {
  await setBoolean(StorageKeys.ONBOARDING, true);
}

export async function isOnboardingCompleted() {
  return getBoolean(StorageKeys.ONBOARDING);
}