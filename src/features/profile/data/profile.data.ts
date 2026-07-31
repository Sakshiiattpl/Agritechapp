import type {
  Achievement,
  FarmerProfile,
  FarmInfo,
  ProfileMenu,
  ProfileStatistic,
} from "../types";

export const PROFILE: FarmerProfile = {
  id: "1",
  name: "Rajesh Kumar",
  mobile: "9876543210",
  email: "rajesh@gmail.com",
  village: "Bassi",
  district: "Jaipur",
  state: "Rajasthan",
  profileImage: "",
  farmArea: "12 Acres",
  farmingType: "Organic Farming",
  experience: "10 Years",
  language: "Hindi",
};

export const PROFILE_STATS: ProfileStatistic[] = [
  {
    id: "1",
    title: "Crops",
    value: "12",
    icon: "leaf",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Orders",
    value: "28",
    icon: "cube",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Schemes",
    value: "6",
    icon: "ribbon",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Loans",
    value: "2",
    icon: "cash",
    color: "#8E24AA",
  },
];

export const PROFILE_MENU: ProfileMenu[] = [
  {
    id: "1",
    title: "Edit Profile",
    subtitle: "Update your personal details",
    icon: "create",
    color: "#2E7D32",
    route: "/(farmer)/profile/edit-profile",
  },
  {
    id: "2",
    title: "Farm Details",
    subtitle: "Manage farm information",
    icon: "leaf",
    color: "#1976D2",
    route: "/(farmer)/profile/farm-details",
  },
  {
    id: "3",
    title: "Achievements",
    subtitle: "View badges and rewards",
    icon: "trophy",
    color: "#FB8C00",
    route: "/(farmer)/profile/achievements",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "1",
    title: "Organic Farmer",
    description: "Successfully completed organic farming certification.",
    date: "20 Jul 2026",
    icon: "medal",
  },
  {
    id: "2",
    title: "Top Seller",
    description: "Sold more than 1000 Kg of crops.",
    date: "10 Jun 2026",
    icon: "trophy",
  },
];

export const FARM_INFO: FarmInfo = {
  crop: "Wheat",
  area: "12 Acres",
  season: "Rabi",
  irrigation: "Drip Irrigation",
};