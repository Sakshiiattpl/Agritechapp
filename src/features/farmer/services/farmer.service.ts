import * as FarmerAPI from "../api/farmer.api";

class FarmerService {
  getDashboard() {
    return FarmerAPI.getDashboard();
  }
}

export default new FarmerService();