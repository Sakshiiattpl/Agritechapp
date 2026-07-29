import storage, {
  StorageKeys,
} from "@/storage/storage";

export function completeOnboarding() {
  storage.set(
    StorageKeys.ONBOARDING,
    true
  );
}

export function isOnboardingCompleted() {
  return storage.getBoolean(
    StorageKeys.ONBOARDING
  );
}