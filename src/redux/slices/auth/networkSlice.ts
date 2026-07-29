import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean;
  type: string;
}

const initialState: NetworkState = {
  isConnected: true,
  isInternetReachable: true,
  type: "unknown",
};

const networkSlice = createSlice({
  name: "network",

  initialState,

  reducers: {
    updateNetwork(
      state,
      action: PayloadAction<Partial<NetworkState>>
    ) {
      Object.assign(state, action.payload);
    },

    resetNetwork: () => initialState,
  },
});

export const {
  updateNetwork,
  resetNetwork,
} = networkSlice.actions;

export default networkSlice.reducer;