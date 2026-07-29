import {
  AI_SCAN_RESULT,
} from "../data/pestDisease.data";

const DiseaseScanApi = {
  scan: async (
    image: string
  ) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    return {
      success: true,

      data: AI_SCAN_RESULT,
    };
  },
};

export default DiseaseScanApi;