import React from "react";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

interface Props {
  children: React.ReactNode;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,

      staleTime: 1000 * 60 * 5,

      gcTime: 1000 * 60 * 30,

      refetchOnReconnect: true,

      refetchOnMount: false,

      refetchOnWindowFocus: false,
    },

    mutations: {
      retry: 1,
    },
  },
});

export default function QueryProvider({
  children,
}: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

export { queryClient };