import storage, {
  StorageKeys,
} from "@/storage/storage";

export function saveLanguage(
  language: string
) {
  storage.set(
    StorageKeys.LANGUAGE,
    language
  );
}

export function getLanguage() {
  return (
    storage.getString(
      StorageKeys.LANGUAGE
    ) ?? "hi"
  );
}