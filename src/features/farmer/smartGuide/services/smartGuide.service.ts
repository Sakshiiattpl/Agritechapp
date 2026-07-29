import SmartGuideApi from "../api/smartGuide.api";

export const SmartGuideService = {
  getMenu: () => SmartGuideApi.getMenu(),

  getCropAdvisory: () =>
    SmartGuideApi.getCropAdvisory(),

  getPestDisease: () =>
    SmartGuideApi.getPestDisease(),

  getCalendar: () =>
    SmartGuideApi.getCalendar(),

  getTasks: () =>
    SmartGuideApi.getTasks(),
};

export default SmartGuideService;