const AiApi = {
  chat: async (message: string) => {
    return Promise.resolve({
      data: {
        answer: `AI Response: ${message}`,
      },
    });
  },

  getHistory: async () => {
    return Promise.resolve({
      data: [],
    });
  },

  getSuggestions: async () => {
    return Promise.resolve({
      data: [],
    });
  },
};

export default AiApi;