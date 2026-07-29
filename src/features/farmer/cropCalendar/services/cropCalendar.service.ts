import CropCalendarApi from "../api/cropCalendar.api";

const CropCalendarService = {
  getDashboard: async () => {
    return await CropCalendarApi.getCalendar();
  },

  refreshDashboard: async () => {
    return await CropCalendarApi.refreshCalendar();
  },
};

export default CropCalendarService;