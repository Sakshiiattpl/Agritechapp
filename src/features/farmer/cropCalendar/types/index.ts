import { Ionicons } from "@expo/vector-icons";

export interface CropCalendar {
  crop: string;
  season: string;
  currentStage: string;
  progress: number;
}

export interface MonthItem {
  id: string;
  name: string;
  active: boolean;
}

export interface CropStage {
  id: string;
  title: string;
  month: string;
  completed: boolean;
}

export interface CalendarTask {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  type:
    | "Irrigation"
    | "Fertilizer"
    | "Harvest"
    | "Spraying";
  completed: boolean;
}

export interface Reminder {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  priority:
    | "Low"
    | "Medium"
    | "High";
}

export interface CalendarStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface CalendarMonth {
  id: string;
  name: string;
}

export interface FarmingTask {
  id: string;
  title: string;
  description: string;
  status:
    | "Pending"
    | "Completed"
    | "Missed";
}

export interface CropEvent {
  id: string;
  title: string;
  description: string;
  stage: string;
  date: string;
  completed: boolean;
}

export interface CalendarFilter {
  id: string;
  title: string;
}

export interface WeeklyTask {
  id: string;
  day: string;
  title: string;
  completed: boolean;
}

export interface StageProgress {
  stage: string;
  percentage: number;
}

export interface WeatherReminder {
  id: string;
  title: string;
  weather: string;
  recommendation: string;
}

export interface FertilizerSchedule {
  id: string;
  fertilizer: string;
  quantity: string;
  date: string;
}

export interface IrrigationSchedule {
  id: string;
  duration: string;
  date: string;
  completed: boolean;
}

export interface HarvestSchedule {
  id: string;
  crop: string;
  expectedYield: string;
  date: string;
}

export interface CropCalendarResponse {
  calendar: CropCalendar;
  months: CalendarMonth[];
  statistics: CalendarStatistic[];
  stages: CropStage[];
  tasks: FarmingTask[];
  reminders: Reminder[];
}