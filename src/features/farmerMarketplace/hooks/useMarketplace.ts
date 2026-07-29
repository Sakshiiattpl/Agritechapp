import { useEffect, useMemo, useState } from "react";

import MarketplaceService from "../services/marketplace.service";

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

export default function useMarketplace() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [dashboard, setDashboard] =
    useState<MarketplaceDashboard | null>(null);

  const [banners, setBanners] =
    useState<MarketplaceBanner[]>([]);

  const [statistics, setStatistics] =
    useState<MarketplaceStatistic[]>([]);

  const [categories, setCategories] =
    useState<MarketplaceCategory[]>([]);

  const [actions, setActions] =
    useState<MarketplaceAction[]>([]);

  const [products, setProducts] =
    useState<CropProduct[]>([]);

  const [buyers, setBuyers] =
    useState<Buyer[]>([]);

  const [listings, setListings] =
    useState<Listing[]>([]);

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [transports, setTransports] =
    useState<TransportBooking[]>([]);

  const [warehouses, setWarehouses] =
    useState<Warehouse[]>([]);

  const [coldStorages, setColdStorages] =
    useState<ColdStorage[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<string>("All");

  const [search, setSearch] =
    useState("");

  const [selectedProduct, setSelectedProduct] =
    useState<CropProduct | null>(null);

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data =
        await MarketplaceService.getDashboard();

      setDashboard(data.dashboard);
      setBanners(data.banners);
      setStatistics(data.statistics);
      setCategories(data.categories);
      setActions(data.actions);
      setProducts(data.products);
      setBuyers(data.buyers);
      setListings(data.listings);
      setOrders(data.orders);
      setTransports(data.transports);
      setWarehouses(data.warehouses);
      setColdStorages(data.coldStorages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const refresh = async () => {
    setRefreshing(true);

    await loadDashboard();

    setRefreshing(false);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const categoryMatch =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      const searchMatch =
        item.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.location
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.farmer
          .toLowerCase()
          .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [
    products,
    selectedCategory,
    search,
  ]);

  const featuredProducts =
    filteredProducts.filter(
      (item) => item.featured
    );

  return {
    loading,
    refreshing,
    refresh,

    dashboard,

    banners,

    statistics,

    categories,

    actions,

    products: filteredProducts,

    featuredProducts,

    buyers,

    listings,

    orders,

    transports,

    warehouses,

    coldStorages,

    search,
    setSearch,

    selectedCategory,
    setSelectedCategory,

    selectedProduct,
    setSelectedProduct,
  };
}