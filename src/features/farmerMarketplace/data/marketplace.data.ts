import type {
  Buyer,
  ColdStorage,
  CropProduct,
  Listing,
  MarketplaceAction,
  MarketplaceBanner,
  MarketplaceCategory,
  MarketplaceDashboard,
  MarketplaceStatistic,
  Order,
  TransportBooking,
  Warehouse,
} from "../types";

export const MARKETPLACE_DASHBOARD: MarketplaceDashboard = {
  totalProducts: 245,
  myListings: 8,
  orders: 14,
  buyers: 52,
};

export const MARKETPLACE_BANNERS: MarketplaceBanner[] = [
  {
    id: "1",
    title: "Sell Crops at Best Price",
    subtitle: "Connect directly with verified buyers",
    image: "",
  },
  {
    id: "2",
    title: "Fresh Crops Available",
    subtitle: "Buy directly from farmers",
    image: "",
  },
];

export const MARKETPLACE_STATISTICS: MarketplaceStatistic[] = [
  {
    id: "1",
    title: "Products",
    value: "245",
    icon: "basket",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Listings",
    value: "08",
    icon: "list",
    color: "#1976D2",
  },
  {
    id: "3",
    title: "Orders",
    value: "14",
    icon: "cube",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Buyers",
    value: "52",
    icon: "people",
    color: "#8E24AA",
  },
];

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  {
    id: "1",
    title: "Grains",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "2",
    title: "Vegetables",
    icon: "nutrition",
    color: "#FB8C00",
  },
  {
    id: "3",
    title: "Fruits",
    icon: "nutrition",
    color: "#E53935",
  },
  {
    id: "4",
    title: "Seeds",
    icon: "flower",
    color: "#8E24AA",
  },
];

export const MARKETPLACE_ACTIONS: MarketplaceAction[] = [
  {
    id: "1",
    title: "Buy Crops",
    icon: "cart",
    color: "#2E7D32",
    route: "/(farmer)/marketplace",
  },
  {
    id: "2",
    title: "Sell Crops",
    icon: "cash",
    color: "#FB8C00",
    route: "/(farmer)/marketplace/sell-crop",
  },
  {
    id: "3",
    title: "My Listings",
    icon: "list",
    color: "#1976D2",
    route: "/(farmer)/marketplace/my-listings",
  },
  {
    id: "4",
    title: "Orders",
    icon: "cube",
    color: "#8E24AA",
    route: "/(farmer)/marketplace/orders",
  },
];
export const PRODUCTS: CropProduct[] = [
  {
    id: "1",
    name: "Premium Wheat",
    category: "Grains",
    image: "",
    farmer: "Rajesh Kumar",
    location: "Jaipur",
    quantity: "500",
    unit: "Kg",
    price: 32,
    rating: 4.8,
    verified: true,
    featured: true,
  },
  {
    id: "2",
    name: "Organic Mustard",
    category: "Seeds",
    image: "",
    farmer: "Mahesh Singh",
    location: "Ajmer",
    quantity: "300",
    unit: "Kg",
    price: 68,
    rating: 4.6,
    verified: true,
    featured: false,
  },
];

export const BUYERS: Buyer[] = [
  {
    id: "1",
    name: "Agro Foods Ltd.",
    location: "Jaipur",
    rating: 4.9,
    verified: true,
    image: "",
  },
  {
    id: "2",
    name: "Fresh Crop Traders",
    location: "Kota",
    rating: 4.7,
    verified: true,
    image: "",
  },
];

export const MY_LISTINGS: Listing[] = [
  {
    id: "1",
    crop: "Wheat",
    quantity: "500 Kg",
    price: 32,
    status: "Active",
    image: "",
  },
  {
    id: "2",
    crop: "Mustard",
    quantity: "300 Kg",
    price: 68,
    status: "Sold",
    image: "",
  },
];

export const ORDERS: Order[] = [
  {
    id: "1",
    product: "Wheat",
    buyer: "ABC Traders",
    quantity: "500 Kg",
    amount: 15000,
    status: "Pending",
    date: "2026-07-20",
    address: "Jaipur, Rajasthan",
  },
];

export const TRANSPORTS: TransportBooking[] = [
  {
    id: "1",
    vehicle: "Mini Truck",
    driver: "Ramesh",
    mobile: "+91 9876543210",
    price: 1200,
    status: "Booked",
  },
];

export const WAREHOUSES: Warehouse[] = [
  {
    id: "1",
    name: "Jaipur Warehouse",
    location: "Jaipur",
    capacity: "500 Ton",
    price: 120,
    rating: 4.7,
  },
];

export const COLD_STORAGES: ColdStorage[] = [
  {
    id: "1",
    name: "Fresh Cold Storage",
    location: "Jaipur",
    temperature: "2°C",
    capacity: "250 Ton",
    price: 180,
  },
];