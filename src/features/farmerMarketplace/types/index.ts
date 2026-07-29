import { Ionicons } from "@expo/vector-icons";

export interface MarketplaceBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface MarketplaceCategory {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface CropProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  farmer: string;
  location: string;
  quantity: string;
  unit: string;
  price: number;
  rating: number;
  verified: boolean;
  featured: boolean;
}

export interface Buyer {
  id: string;
  name: string;
  location: string;
  rating: number;
  verified: boolean;
  image: string;
}

export interface MarketplaceStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface MarketplaceAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route: string;
}

export interface MarketplaceDashboard {
  totalProducts: number;
  myListings: number;
  orders: number;
  buyers: number;
}

export interface Order {
  id: string;
  product: string;
  buyer: string;
  quantity: string;
  amount: number;
  status: "Pending" | "Accepted" | "Shipped" | "Delivered";
  date: string;
  address: string;
}

export interface Listing {
  id: string;
  crop: string;
  quantity: string;
  price: number;
  status: "Active" | "Sold" | "Expired";
  image: string;
}

export interface TransportBooking {
  id: string;
  vehicle: string;
  driver: string;
  mobile: string;
  price: number;
  status: "Booked" | "Completed";
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  capacity: string;
  price: number;
  rating: number;
}

export interface ColdStorage {
  id: string;
  name: string;
  location: string;
  temperature: string;
  capacity: string;
  price: number;
}