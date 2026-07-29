import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProfileState {
  profileCompleted: boolean;
  completion: number;
}

const initialState: ProfileState = {
  profileCompleted: false,
  completion: 0,
};

const profileSlice = createSlice({
  name: "profile",

  initialState,

  reducers: {
    updateCompletion(
      state,
      action: PayloadAction<number>
    ) {
      state.completion = action.payload;
      state.profileCompleted =
        action.payload >= 100;
    },

    resetProfile: () => initialState,
  },
});

export const {
  updateCompletion,
  resetProfile,
} = profileSlice.actions;

export default profileSlice.reducer;