import EquipmentApi from "../api/equipment.api";

const EquipmentService = {
  async getDashboard() {
    return EquipmentApi.getDashboard();
  },
};

export default EquipmentService;