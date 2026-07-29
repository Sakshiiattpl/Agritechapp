import DiseaseScanApi from "../api/diseaseScan.api";

const DiseaseScanService = {
  scanDisease: async (
    image: string
  ) => {
    const { data } =
      await DiseaseScanApi.scan(image);

    return data;
  },
};

export default DiseaseScanService;