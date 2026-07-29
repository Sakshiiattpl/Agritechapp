import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import PestDiseaseService from "../services/pestDisease.service";
import type { PestDiseaseItem } from "../types";

export const fetchPestDiseaseList = createAsyncThunk<
  PestDiseaseItem[],
  string
>(
  "pestDisease/fetchList",
  async (cropName) => {
    const response =
      await PestDiseaseService.getPestDiseaseList(cropName);

    return response.data;
  }
);

interface PestDiseaseState {
  list: PestDiseaseItem[];
  searchQuery: string;
  selectedCrop: string;
  loading: boolean;
  error: string | null;
}

const initialState: PestDiseaseState = {
  list: [],
  searchQuery: "",
  selectedCrop: "Wheat",
  loading: false,
  error: null,
};

const pestDiseaseSlice = createSlice({
  name: "pestDisease",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCrop: (state, action: PayloadAction<string>) => {
      state.selectedCrop = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPestDiseaseList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPestDiseaseList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPestDiseaseList.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message ??
          "Unable to load pest & disease data.";
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCrop,
} = pestDiseaseSlice.actions;

export default pestDiseaseSlice.reducer;