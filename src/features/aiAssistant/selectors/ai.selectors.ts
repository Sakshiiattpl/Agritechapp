import { RootState } from "@/redux/store";

export const selectMessages =
  (state: RootState) =>
    state.ai.messages;

export const
  selectSuggestions =
  (state: RootState) =>
    state.ai.suggestions;

export const
  selectAILoading =
  (state: RootState) =>
    state.ai.loading;

export const
  selectAITyping =
  (state: RootState) =>
    state.ai.typing;