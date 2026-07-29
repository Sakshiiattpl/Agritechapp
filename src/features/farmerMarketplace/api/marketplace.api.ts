import {
  BUYERS,
  COLD_STORAGES,
  MARKETPLACE_ACTIONS,
  MARKETPLACE_BANNERS,
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_DASHBOARD,
  MARKETPLACE_STATISTICS,
  MY_LISTINGS,
  ORDERS,
  PRODUCTS,
  TRANSPORTS,
  WAREHOUSES,
} from "../data/marketplace.data";

const MarketplaceApi = {
  getDashboard: async () => {
    return Promise.resolve({
      data: MARKETPLACE_DASHBOARD,
    });
  },

  refreshDashboard: async () => {
    return Promise.resolve({
      data: MARKETPLACE_DASHBOARD,
    });
  },

  getBanners: async () => {
    return Promise.resolve({
      data: MARKETPLACE_BANNERS,
    });
  },

  getStatistics: async () => {
    return Promise.resolve({
      data: MARKETPLACE_STATISTICS,
    });
  },

  getCategories: async () => {
    return Promise.resolve({
      data: MARKETPLACE_CATEGORIES,
    });
  },

  getActions: async () => {
    return Promise.resolve({
      data: MARKETPLACE_ACTIONS,
    });
  },

  getProducts: async () => {
    return Promise.resolve({
      data: PRODUCTS,
    });
  },

  getProductById: async (id: string) => {
    const product =
      PRODUCTS.find((item) => item.id === id) ?? null;

    return Promise.resolve({
      data: product,
    });
  },

  getBuyers: async () => {
    return Promise.resolve({
      data: BUYERS,
    });
  },

  getListings: async () => {
    return Promise.resolve({
      data: MY_LISTINGS,
    });
  },

  getListingById: async (id: string) => {
    const listing =
      MY_LISTINGS.find((item) => item.id === id) ?? null;

    return Promise.resolve({
      data: listing,
    });
  },

  getOrders: async () => {
    return Promise.resolve({
      data: ORDERS,
    });
  },

  getOrderById: async (id: string) => {
    const order =
      ORDERS.find((item) => item.id === id) ?? null;

    return Promise.resolve({
      data: order,
    });
  },

  getTransports: async () => {
    return Promise.resolve({
      data: TRANSPORTS,
    });
  },

  getWarehouses: async () => {
    return Promise.resolve({
      data: WAREHOUSES,
    });
  },

  getColdStorages: async () => {
    return Promise.resolve({
      data: COLD_STORAGES,
    });
  },
};

export default MarketplaceApi;