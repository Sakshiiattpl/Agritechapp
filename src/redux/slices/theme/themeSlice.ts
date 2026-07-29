import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  primaryColor: string;
  fontScale: number;
  rtl: boolean;
}

const initialState: ThemeState = {
  mode: "light",
  primaryColor: "#2E7D32",
  fontScale: 1,
  rtl: false,
};

const themeSlice = createSlice({
  name: "theme",

  initialState,

  reducers: {
    setTheme(
      state,
      action: PayloadAction<ThemeMode>
    ) {
      state.mode = action.payload;
    },

    setPrimaryColor(
      state,
      action: PayloadAction<string>
    ) {
      state.primaryColor = action.payload;
    },

    setFontScale(
      state,
      action: PayloadAction<number>
    ) {
      state.fontScale = action.payload;
    },

    setRTL(
      state,
      action: PayloadAction<boolean>
    ) {
      state.rtl = action.payload;
    },

    resetTheme: () => initialState,
  },
});

export const {
  setTheme,
  setPrimaryColor,
  setFontScale,
  setRTL,
  resetTheme,
} = themeSlice.actions;

export default themeSlice.reducer;