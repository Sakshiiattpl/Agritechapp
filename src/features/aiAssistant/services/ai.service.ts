import AIAssistantApi from "../api/ai.api";

const AIAssistantService = {
  async chat(message: string) {
    const response =
      await AIAssistantApi.chat(message);

    return response.data;
  },

  async getHistory() {
    const response =
      await AIAssistantApi.getHistory();

    return response.data;
  },

  async getSuggestions() {
    const response =
      await AIAssistantApi.getSuggestions();

    return response.data;
  },
};

export default AIAssistantService;