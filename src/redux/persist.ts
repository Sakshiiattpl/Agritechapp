import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer } from "redux-persist";
import type { PersistConfig } from "redux-persist";

import rootReducer from "./rootReducer";

const persistConfig: PersistConfig<any> = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["auth", "theme", "profile", "app"],
};

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer as any
);

export default persistedReducer;