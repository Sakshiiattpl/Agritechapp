import {
  RECOMMENDATIONS,
} from "../data/cropRecommendation.data";

export async function getRecommendations() {
  await new Promise((resolve) =>
    setTimeout(resolve, 800)
  );

  return {
    success: true,
    data: RECOMMENDATIONS,
  };
}