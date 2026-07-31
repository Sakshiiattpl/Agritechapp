import FinanceApi from "../api/finance.api";

const FinanceService = {
  async getDashboard() {
    return FinanceApi.getDashboard();
  },
};

export default FinanceService;