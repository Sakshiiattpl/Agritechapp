import * as DashboardAPI from "../api/dashboard.api";

class DashboardService {
  async getDashboard() {
    return DashboardAPI.getDashboard();
  }

  async refreshDashboard() {
    return DashboardAPI.refreshDashboard();
  }
}

export default new DashboardService();