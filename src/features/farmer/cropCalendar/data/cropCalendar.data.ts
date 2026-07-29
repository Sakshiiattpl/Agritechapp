import {
  CalendarMonth,
  CalendarStatistic,
  CropStage,
  FarmingTask,
  Reminder,
} from "../types";

export const MONTHS: CalendarMonth[] = [
  {
    id: "1",
    name: "Jan",
  },
  {
    id: "2",
    name: "Feb",
  },
  {
    id: "3",
    name: "Mar",
  },
  {
    id: "4",
    name: "Apr",
  },
  {
    id: "5",
    name: "May",
  },
  {
    id: "6",
    name: "Jun",
  },
  {
    id: "7",
    name: "Jul",
  },
  {
    id: "8",
    name: "Aug",
  },
  {
    id: "9",
    name: "Sep",
  },
  {
    id: "10",
    name: "Oct",
  },
  {
    id: "11",
    name: "Nov",
  },
  {
    id: "12",
    name: "Dec",
  },
];

export const CALENDAR_STATISTICS: CalendarStatistic[] = [
  {
    id: "1",
    title: "Tasks",
    value: "12",
    icon: "checkmark-circle",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Completed",
    value: "8",
    icon: "checkmark-done",
    color: "#1565C0",
  },
  {
    id: "3",
    title: "Pending",
    value: "4",
    icon: "time",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Reminders",
    value: "3",
    icon: "notifications",
    color: "#8E24AA",
  },
];

export const CROP_PROGRESS = 68;

export const CROP_STAGES: CropStage[] = [
  {
    id: "1",
    title: "Land Preparation",
    month: "June",
    completed: true,
  },
  {
    id: "2",
    title: "Seed Sowing",
    month: "July",
    completed: true,
  },
  {
    id: "3",
    title: "Germination",
    month: "August",
    completed: true,
  },
  {
    id: "4",
    title: "Vegetative Growth",
    month: "September",
    completed: false,
  },
  {
    id: "5",
    title: "Flowering",
    month: "October",
    completed: false,
  },
  {
    id: "6",
    title: "Harvest",
    month: "November",
    completed: false,
  },
];

export const FARMING_TASKS: FarmingTask[] = [
  {
    id: "1",
    title: "Apply Urea",
    description: "First nitrogen dose for wheat crop.",
    status: "Pending",
  },
  {
    id: "2",
    title: "Field Inspection",
    description: "Check for pest attack.",
    status: "Completed",
  },
  {
    id: "3",
    title: "Irrigation",
    description: "Water the crop in evening.",
    status: "Pending",
  },
  {
    id: "4",
    title: "Weeding",
    description: "Remove unwanted weeds.",
    status: "Completed",
  },
];

export const REMINDERS: Reminder[] = [
  {
    id: "1",
    title: "Spray Fungicide Tomorrow",
    subtitle: "Protect wheat crop from fungal infection",
    date: "Tomorrow • 08:00 AM",
    priority: "High",
  },
  {
    id: "2",
    title: "Soil Moisture Check",
    subtitle: "Inspect moisture before irrigation",
    date: "25 Jul • 09:30 AM",
    priority: "Medium",
  },
  {
    id: "3",
    title: "Government Scheme Deadline",
    subtitle: "Submit PM-Kisan application",
    date: "28 Jul • 05:00 PM",
    priority: "Low",
  },
];