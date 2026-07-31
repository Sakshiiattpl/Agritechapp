const ExpertApi = {
  async getDashboard() {
    return Promise.resolve({
      dashboard: null,
      statistics: [],
      categories: [],
      experts: [],
      appointments: [],
    });
  },
};

export default ExpertApi;