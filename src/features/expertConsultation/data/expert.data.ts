import type {
  Appointment,
  Expert,
  ExpertCategory,
  ExpertDashboard,
  ExpertStatistic,
} from "../types";

export const EXPERT_DASHBOARD: ExpertDashboard = {
  totalExperts: 48,
  availableExperts: 27,
  appointments: 4,
  completedConsultations: 18,
};

export const EXPERT_STATISTICS: ExpertStatistic[] = [
  {
    id: "1",
    title: "Experts",
    value: "48",
    icon: "people",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Available",
    value: "27",
    icon: "checkmark-circle",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Appointments",
    value: "04",
    icon: "calendar",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Completed",
    value: "18",
    icon: "medal",
    color: "#8E24AA",
  },
];

export const EXPERT_CATEGORIES: ExpertCategory[] = [
  {
    id: "1",
    title: "All",
    icon: "apps",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Crop",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Soil",
    icon: "earth",
    color: "#795548",
  },
  {
    id: "4",
    title: "Livestock",
    icon: "paw",
    color: "#1976D2",
  },
  {
    id: "5",
    title: "Organic",
    icon: "flower",
    color: "#8E24AA",
  },
];

export const EXPERTS: Expert[] = [
  {
    id: "1",
    name: "Dr. Rajesh Sharma",
    specialization: "Crop",
    qualification: "PhD Agriculture",
    experience: 15,
    rating: 4.9,
    consultations: 2400,
    image: "",
    location: "Jaipur",
    languages: ["Hindi", "English"],
    available: true,
    consultationFee: 499,
  },
  {
    id: "2",
    name: "Dr. Meena Patel",
    specialization: "Soil",
    qualification: "M.Sc Soil Science",
    experience: 12,
    rating: 4.8,
    consultations: 1800,
    image: "",
    location: "Ajmer",
    languages: ["Hindi", "English"],
    available: false,
    consultationFee: 399,
  },
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: "1",
    expertName: "Dr. Rajesh Sharma",
    specialization: "Crop",
    date: "2026-08-05",
    time: "11:00 AM",
    type: "Video",
    status: "Upcoming",
  },
];