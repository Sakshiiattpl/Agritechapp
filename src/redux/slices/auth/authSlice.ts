/**
 * ==========================================================
 * ATTPL AGRITECH
 * Authentication Slice
 * ==========================================================
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  fullName: string;
  mobile: string;
  email?: string;
  profileImage?: string;

  role:
    | "farmer"
    | "fpo"
    | "vendor"
    | "buyer"
    | "consultant"
    | "investor"
    | "admin";

  state?: string;
  district?: string;
}

interface AuthState {
  isAuthenticated: boolean;

  isLoading: boolean;

  token: string | null;

  refreshToken: string | null;

  user: User | null;
}

const initialState: AuthState = {
  isAuthenticated: false,

  isLoading: false,

  token: null,

  refreshToken: null,

  user: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setLoading: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.isLoading = action.payload;
    },

    loginSuccess: (
      state,
      action: PayloadAction<{
        token: string;
        refreshToken?: string;
        user: User;
      }>
    ) => {
      state.isAuthenticated = true;

      state.token = action.payload.token;

      state.refreshToken =
        action.payload.refreshToken ?? null;

      state.user = action.payload.user;

      state.isLoading = false;
    },

    updateUser: (
      state,
      action: PayloadAction<User>
    ) => {
      state.user = action.payload;
    },

    updateToken: (
      state,
      action: PayloadAction<string>
    ) => {
      state.token = action.payload;
    },

    logout: (state) => {
      state.isAuthenticated = false;

      state.token = null;

      state.refreshToken = null;

      state.user = null;

      state.isLoading = false;
    },

    resetAuth: () => initialState,
  },
});

export const {
  setLoading,
  loginSuccess,
  updateUser,
  updateToken,
  logout,
  resetAuth,
} = authSlice.actions;

export default authSlice.reducer;