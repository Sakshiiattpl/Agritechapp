import SchemesApi from "../api/schemes.api";

const SchemesService = {
  async getSchemes() {
    const response =
      await SchemesApi.getSchemes();

    return response.data;
  },
};

export default SchemesService;