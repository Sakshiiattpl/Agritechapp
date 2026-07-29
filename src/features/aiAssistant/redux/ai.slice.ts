import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import AIService from "../services/ai.service";

import type {
  ChatMessage,
  AISuggestion,
} from "../types";

export const fetchConversation =
  createAsyncThunk(
    "ai/fetchConversation",

    async () => {
      const response =
        await AIService.getConversation();

      return response.data;
    }
  );

export const sendAIMessage =
  createAsyncThunk(
    "ai/sendMessage",

    async (
      message: string
    ) => {
      const response =
        await AIService.sendMessage(
          message
        );

      return response.data;
    }
  );

interface AIState {
  messages: ChatMessage[];

  suggestions:
    AISuggestion[];

  loading: boolean;

  typing: boolean;
}

const initialState: AIState = {
  messages: [],

  suggestions: [],

  loading: false,

  typing: false,
};

const aiSlice = createSlice({
  name: "ai",

  initialState,

  reducers: {
    addUserMessage(
      state,

      action: PayloadAction<ChatMessage>
    ) {
      state.messages.push(
        action.payload
      );
    },
  },

  extraReducers: (
    builder
  ) => {
    builder

      .addCase(
        fetchConversation.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        fetchConversation.fulfilled,
        (state, action) => {
          state.loading = false;

          state.messages =
            action.payload.messages;

          state.suggestions =
            action.payload.suggestions;
        }
      )

      .addCase(
        sendAIMessage.pending,
        (state) => {
          state.typing = true;
        }
      )

      .addCase(
        sendAIMessage.fulfilled,
        (state, action) => {
          state.typing = false;

          state.messages.push(
            action.payload
          );
        }
      )

      .addCase(
        sendAIMessage.rejected,
        (state) => {
          state.typing = false;
        }
      );
  },
});

export const {
  addUserMessage,
} = aiSlice.actions;

export default aiSlice.reducer;