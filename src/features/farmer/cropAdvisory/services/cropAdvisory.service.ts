import CropAdvisoryApi from "../api/cropAdvisory.api";
import { CROP_ADVISORY } from "../data/cropAdvisory.data";

const CropAdvisoryService = {
  getAdvisory: async (cropName: string) => {
    try {
      const response = await CropAdvisoryApi.getAdvisory(cropName);
      return response;
    } catch (error) {
      return { data: CROP_ADVISORY };
    }
  },
};

export default CropAdvisoryService;
