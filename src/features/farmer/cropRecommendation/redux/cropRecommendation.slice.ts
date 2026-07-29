import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import CropRecommendationService from "../services/cropRecommendation.service";

export const fetchRecommendations =
  createAsyncThunk(
    "cropRecommendation/fetch",

    async () => {
      const response =
        await CropRecommendationService.getRecommendations();

      return response.data;
    }
  );

interface CropRecommendationState {
  recommendations: any[];

  selectedSeason: string | null;

  selectedSoil: string | null;

  selectedCategory: string | null;

  loading: boolean;

  error: string | null;
}

const initialState: CropRecommendationState =
{
  recommendations: [],

  selectedSeason: null,

  selectedSoil: null,

  selectedCategory: null,

  loading: false,

  error: null,
};

const cropRecommendationSlice =
  createSlice({
    name: "cropRecommendation",

    initialState,

    reducers: {
      setSeason: (
        state,
        action: PayloadAction<string | null>
      ) => {
        state.selectedSeason =
          action.payload;
      },

      setSoil: (
        state,
        action: PayloadAction<string | null>
      ) => {
        state.selectedSoil =
          action.payload;
      },

      setCategory: (
        state,
        action: PayloadAction<string | null>
      ) => {
        state.selectedCategory =
          action.payload;
      },

      clearFilters: (state) => {
        state.selectedSeason = null;

        state.selectedSoil = null;

        state.selectedCategory =
          null;
      },
    },

    extraReducers: (builder) => {
      builder

        .addCase(
          fetchRecommendations.pending,
          (state) => {
            state.loading = true;

            state.error = null;
          }
        )

        .addCase(
          fetchRecommendations.fulfilled,
          (state, action) => {
            state.loading = false;

            state.recommendations =
              action.payload;
          }
        )

        .addCase(
          fetchRecommendations.rejected,
          (state, action) => {
            state.loading = false;

            state.error =
              action.error.message ??
              "Unable to load recommendations.";
          }
        );
    },
  });

export const {
  setSeason,
  setSoil,
  setCategory,
  clearFilters,
} = cropRecommendationSlice.actions;

export default cropRecommendationSlice.reducer;