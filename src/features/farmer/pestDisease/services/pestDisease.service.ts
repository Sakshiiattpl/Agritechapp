import PestDiseaseApi from "../api/pestDisease.api";
import { DISEASES } from "../data/pestDisease.data";

const PestDiseaseService = {
  getPestDiseaseList: async (cropName: string) => {
    try {
      const response = await PestDiseaseApi.getPestDiseaseList(cropName);
      return response;
    } catch (error) {
      return { data: DISEASES };
    }
  },

  scanPlant: async (imageUri: string) => {
    const response = await PestDiseaseApi.scanPlant(imageUri);
    return response;
  },
};

export default PestDiseaseService;