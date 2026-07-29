import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import { CropAdvisoryService } from "../services/cropAdvisory.service";
import type { CropAdvisory, AdvisoryTab } from "../types";

export const fetchCropAdvisory = createAsyncThunk<CropAdvisory, string>(
  "cropAdvisory/fetch",
  async (cropName) => {
    const response = await CropAdvisoryService.getAdvisory(cropName);

    if (!response) {
      throw new Error(`No advisory found for crop: ${cropName}`);
    }

    return response;
  }
);

interface CropAdvisoryState {
  selectedCrop: string;
  activeTab: AdvisoryTab;
  advisory: CropAdvisory | null;
  loading: boolean;
  error: string | null;
}

const initialState: CropAdvisoryState = {
  selectedCrop: "Wheat",
  activeTab: "Overview",
  advisory: null,
  loading: false,
  error: null,
};

const cropAdvisorySlice = createSlice({
  name: "cropAdvisory",
  initialState,
  reducers: {
    setSelectedCrop: (state, action: PayloadAction<string>) => {
      state.selectedCrop = action.payload;
    },
    setActiveTab: (state, action: PayloadAction<AdvisoryTab>) => {
      state.activeTab = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCropAdvisory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCropAdvisory.fulfilled, (state, action) => {
        state.loading = false;
        state.advisory = action.payload;
      })
      .addCase(fetchCropAdvisory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Unable to load advisory.";
      });
  },
});

export const { setSelectedCrop, setActiveTab } = cropAdvisorySlice.actions;

export default cropAdvisorySlice.reducer;