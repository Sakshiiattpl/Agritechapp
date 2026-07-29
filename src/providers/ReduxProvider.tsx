import React from "react";

import { Provider } from "react-redux";

import { PersistGate } from "redux-persist/integration/react";

import {
  store,
  persistor,
} from "@/redux/store";

interface Props {
  children: React.ReactNode;
}

export default function ReduxProvider({
  children,
}: Props) {
  return (
    <Provider store={store}>
      <PersistGate
        loading={null}
        persistor={persistor}
      >
        {children}
      </PersistGate>
    </Provider>
  );
}