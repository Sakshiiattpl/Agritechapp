import { PEST_DISEASE_LIST } from "../data/pestDisease.data";

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const PestDiseaseApi = {
  getPestDiseaseList: async (cropName: string) => {
    await delay(700);

    return {
      success: true,
      data: PEST_DISEASE_LIST.filter(
        (item) =>
          item.cropName.toLowerCase() === cropName.toLowerCase()
      ),
    };
  },

  scanPlant: async (imageUri: string) => {
    await delay(1500);

    return {
      success: true,
      data: {
        image: imageUri,
        disease: "Yellow Rust",
        confidence: 96,
        riskLevel: "High",
        recommendation:
          "Spray Propiconazole 25 EC @ 200ml/acre. Avoid excess irrigation and monitor the crop every 3-5 days.",
      },
    };
  },
};

export default PestDiseaseApi;