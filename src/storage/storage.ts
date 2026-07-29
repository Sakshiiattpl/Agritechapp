import AsyncStorage from "@react-native-async-storage/async-storage";

export const setString = async (key: string, value: string) => {
  await AsyncStorage.setItem(key, value);
};

export const getString = async (key: string): Promise<string> => {
  return (await AsyncStorage.getItem(key)) ?? "";
};

export const setBoolean = async (key: string, value: boolean) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const getBoolean = async (key: string): Promise<boolean> => {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : false;
};

export const setNumber = async (key: string, value: number) => {
  await AsyncStorage.setItem(key, value.toString());
};

export const getNumber = async (key: string): Promise<number> => {
  const value = await AsyncStorage.getItem(key);
  return value ? Number(value) : 0;
};

export const setObject = async <T>(key: string, value: T) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const getObject = async <T>(key: string): Promise<T | null> => {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};

export const removeItem = async (key: string) => {
  await AsyncStorage.removeItem(key);
};

export const clearStorage = async () => {
  await AsyncStorage.clear();
};