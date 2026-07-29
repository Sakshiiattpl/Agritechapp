import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import AIService from "../services/ai.service";

import type {
  AIMessage,
  AISuggestion,
} from "../types";

export const fetchConversation = createAsyncThunk(
  "ai/fetchConversation",
  async () => {
    const [messages, suggestions] = await Promise.all([
      AIService.getHistory(),
      AIService.getSuggestions(),
    ]);

    return { messages, suggestions };
  }
);

export const sendAIMessage = createAsyncThunk(
  "ai/sendMessage",
  async (message: string) => {
    const response = await AIService.chat(message);

    const aiMessage: AIMessage = {
      id: Date.now().toString(),
      message: response.answer,
      sender: "ai",
      time: new Date().toISOString(),
    };

    return aiMessage;
  }
);

interface AIState {
  messages: AIMessage[];
  suggestions: AISuggestion[];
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
    addUserMessage(state, action: PayloadAction<AIMessage>) {
      state.messages.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversation.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload.messages as AIMessage[];
        state.suggestions = action.payload.suggestions as AISuggestion[];
      })
      .addCase(fetchConversation.rejected, (state) => {
        state.loading = false;
      })
      .addCase(sendAIMessage.pending, (state) => {
        state.typing = true;
      })
      .addCase(sendAIMessage.fulfilled, (state, action) => {
        state.typing = false;
        state.messages.push(action.payload);
      })
      .addCase(sendAIMessage.rejected, (state) => {
        state.typing = false;
      });
  },
});

export const { addUserMessage } = aiSlice.actions;

export default aiSlice.reducer;