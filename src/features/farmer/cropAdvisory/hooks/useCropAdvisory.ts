import {
  AI_RECOMMENDATION,
  CROP_ADVISORIES,
  CROP_CATEGORIES,
} from "../data/cropAdvisory.data";

export default function useCropAdvisory() {
  return {
    loading: false,
    refresh: () => {},
    categories: CROP_CATEGORIES,
    crops: CROP_ADVISORIES,
    recommendation: AI_RECOMMENDATION,
  };
}