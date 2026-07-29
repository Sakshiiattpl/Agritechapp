import {
    CROP_ADVISORIES,
    CROP_CATEGORIES,
    AI_RECOMMENDATION,
} from "../data/cropAdvisory.data";

const CropAdvisoryApi = {
    getCategories: async () => CROP_CATEGORIES,

    getCropAdvisories: async () => CROP_ADVISORIES,

    getRecommendation: async () => AI_RECOMMENDATION,
};

export default CropAdvisoryApi;