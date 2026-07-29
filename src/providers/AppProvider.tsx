import React from "react";

import ReduxProvider from "./ReduxProvider";

import QueryProvider from "./QueryProvider";

import ThemeProvider from "./ThemeProvider";

interface Props {
  children: React.ReactNode;
}

export default function AppProvider({
  children,
}: Props) {
  return (
    <ReduxProvider>
      <QueryProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}