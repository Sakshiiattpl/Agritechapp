import ExpertApi from "../api/expert.api";

const ExpertService = {
  async getDashboard() {
    return ExpertApi.getDashboard();
  },
};

export default ExpertService;