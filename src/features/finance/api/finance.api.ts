const FinanceApi = {
  async getDashboard() {
    return Promise.resolve({
      dashboard: null,
      statistics: [],
      categories: [],
      loans: [],
      history: [],
      banks: [],
    });
  },
};

export default FinanceApi;