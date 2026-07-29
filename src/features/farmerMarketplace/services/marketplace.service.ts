import MarketplaceApi from "../api/marketplace.api";

const MarketplaceService = {
  getDashboard: async () => {
    const [
      dashboard,
      banners,
      statistics,
      categories,
      actions,
      products,
      buyers,
      listings,
      orders,
      transports,
      warehouses,
      coldStorages,
    ] = await Promise.all([
      MarketplaceApi.getDashboard(),
      MarketplaceApi.getBanners(),
      MarketplaceApi.getStatistics(),
      MarketplaceApi.getCategories(),
      MarketplaceApi.getActions(),
      MarketplaceApi.getProducts(),
      MarketplaceApi.getBuyers(),
      MarketplaceApi.getListings(),
      MarketplaceApi.getOrders(),
      MarketplaceApi.getTransports(),
      MarketplaceApi.getWarehouses(),
      MarketplaceApi.getColdStorages(),
    ]);

    return {
      dashboard: dashboard.data,
      banners: banners.data,
      statistics: statistics.data,
      categories: categories.data,
      actions: actions.data,
      products: products.data,
      buyers: buyers.data,
      listings: listings.data,
      orders: orders.data,
      transports: transports.data,
      warehouses: warehouses.data,
      coldStorages: coldStorages.data,
    };
  },

  refreshDashboard: async () => {
    return MarketplaceService.getDashboard();
  },

  getProduct: async (id: string) => {
    const response =
      await MarketplaceApi.getProductById(id);

    return response.data;
  },

  getListing: async (id: string) => {
    const response =
      await MarketplaceApi.getListingById(id);

    return response.data;
  },

  getOrder: async (id: string) => {
    const response =
      await MarketplaceApi.getOrderById(id);

    return response.data;
  },
};

export default MarketplaceService;