import type {
  Booking,
  Equipment,
  EquipmentCategory,
  EquipmentStatistic,
  RentalDashboard,
} from "../types";

export const RENTAL_DASHBOARD: RentalDashboard = {
  totalEquipment: 125,
  myBookings: 3,
  available: 94,
  nearby: 28,
};

export const EQUIPMENT_STATISTICS: EquipmentStatistic[] = [
  {
    id: "1",
    title: "Equipment",
    value: "125",
    icon: "construct",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Available",
    value: "94",
    icon: "checkmark-circle",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Bookings",
    value: "03",
    icon: "calendar",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Nearby",
    value: "28",
    icon: "location",
    color: "#8E24AA",
  },
];

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: "1",
    title: "All",
    icon: "apps",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Tractor",
    icon: "car",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Harvester",
    icon: "construct",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Sprayer",
    icon: "water",
    color: "#1976D2",
  },
  {
    id: "5",
    title: "Seeder",
    icon: "leaf",
    color: "#8E24AA",
  },
];

export const EQUIPMENT: Equipment[] = [
  {
    id: "1",
    name: "John Deere Tractor",
    category: "Tractor",
    image: "",
    owner: "Rajesh Kumar",
    location: "Jaipur",
    pricePerDay: 2500,
    rating: 4.8,
    available: true,
    description:
      "45 HP tractor suitable for farming operations.",
  },
  {
    id: "2",
    name: "Combine Harvester",
    category: "Harvester",
    image: "",
    owner: "Mahesh Singh",
    location: "Ajmer",
    pricePerDay: 6500,
    rating: 4.7,
    available: true,
    description:
      "Efficient harvesting machine for wheat and rice.",
  },
];

export const BOOKINGS: Booking[] = [
  {
    id: "1",
    equipment: "John Deere Tractor",
    owner: "Rajesh Kumar",
    startDate: "2026-08-01",
    endDate: "2026-08-03",
    totalAmount: 7500,
    status: "Confirmed",
  },
];