const EquipmentApi = {
  async getDashboard() {
    return Promise.resolve({
      dashboard: null,
      statistics: [],
      categories: [],
      equipment: [],
      bookings: [],
    });
  },
};

export default EquipmentApi;