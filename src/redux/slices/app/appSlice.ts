/**
 * ==========================================================
 * ATTPL AGRITECH
 * App Slice
 * Global Application State
 * ==========================================================
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AppLocation {
  latitude: number;
  longitude: number;
  address?: string;
  village?: string;
  block?: string;
  tehsil?: string;
  district?: string;
  state?: string;
  country?: string;
  pincode?: string;
}

export interface AppState {
  isFirstLaunch: boolean;

  onboardingCompleted: boolean;

  splashCompleted: boolean;

  appLoading: boolean;

  language: "en" | "hi";

  location: AppLocation | null;

  notificationsEnabled: boolean;

  internetConnected: boolean;

  maintenanceMode: boolean;

  appVersion: string;
}

const initialState: AppState = {
  isFirstLaunch: true,

  onboardingCompleted: false,

  splashCompleted: false,

  appLoading: false,

  language: "en",

  location: null,

  notificationsEnabled: true,

  internetConnected: true,

  maintenanceMode: false,

  appVersion: "1.0.0",
};

const appSlice = createSlice({
  name: "app",

  initialState,

  reducers: {
    setFirstLaunch(state, action: PayloadAction<boolean>) {
      state.isFirstLaunch = action.payload;
    },

    completeOnboarding(state) {
      state.onboardingCompleted = true;
    },

    completeSplash(state) {
      state.splashCompleted = true;
    },

    setAppLoading(state, action: PayloadAction<boolean>) {
      state.appLoading = action.payload;
    },

    setLanguage(
      state,
      action: PayloadAction<"en" | "hi">
    ) {
      state.language = action.payload;
    },

    setLocation(
      state,
      action: PayloadAction<AppLocation | null>
    ) {
      state.location = action.payload;
    },

    setNotifications(
      state,
      action: PayloadAction<boolean>
    ) {
      state.notificationsEnabled = action.payload;
    },

    setInternetStatus(
      state,
      action: PayloadAction<boolean>
    ) {
      state.internetConnected = action.payload;
    },

    setMaintenanceMode(
      state,
      action: PayloadAction<boolean>
    ) {
      state.maintenanceMode = action.payload;
    },

    setAppVersion(
      state,
      action: PayloadAction<string>
    ) {
      state.appVersion = action.payload;
    },

    resetAppState: () => initialState,
  },
});

export const {
  setFirstLaunch,
  completeOnboarding,
  completeSplash,
  setAppLoading,
  setLanguage,
  setLocation,
  setNotifications,
  setInternetStatus,
  setMaintenanceMode,
  setAppVersion,
  resetAppState,
} = appSlice.actions;

export default appSlice.reducer;