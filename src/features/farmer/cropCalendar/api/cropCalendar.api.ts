import {
  CALENDAR_STATISTICS,
  CROP_PROGRESS,
  CROP_STAGES,
  FARMING_TASKS,
  MONTHS,
  REMINDERS,
} from "../data/cropCalendar.data";

import type {
  CropCalendar,
  CropCalendarResponse,
} from "../types";

const CALENDAR: CropCalendar = {
  crop: "Wheat",
  season: "Rabi",
  currentStage: "Vegetative",
  progress: CROP_PROGRESS,
};

const delay = (ms: number) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );

const CropCalendarApi = {
  async getCalendar(): Promise<CropCalendarResponse> {
    await delay(400);

    return {
      calendar: CALENDAR,
      months: MONTHS,
      statistics: CALENDAR_STATISTICS,
      stages: CROP_STAGES,
      tasks: FARMING_TASKS,
      reminders: REMINDERS,
    };
  },

  async refreshCalendar(): Promise<CropCalendarResponse> {
    await delay(800);

    return {
      calendar: CALENDAR,
      months: MONTHS,
      statistics: CALENDAR_STATISTICS,
      stages: CROP_STAGES,
      tasks: FARMING_TASKS,
      reminders: REMINDERS,
    };
  },

  async getCropStages() {
    await delay(300);

    return CROP_STAGES;
  },

  async getTasks() {
    await delay(300);

    return FARMING_TASKS;
  },

  async getReminders() {
    await delay(300);

    return REMINDERS;
  },

  async getStatistics() {
    await delay(300);

    return CALENDAR_STATISTICS;
  },
};

export default CropCalendarApi;