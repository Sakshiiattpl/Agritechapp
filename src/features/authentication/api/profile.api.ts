// import {apiClient} from "@/api/client";

// import {
//   CompleteProfileRequest,
//   CompleteProfileResponse,
// } from "../types/profile.types";

// const AUTH_PREFIX = "/auth";

// export async function completeProfile(
//   payload: CompleteProfileRequest
// ): Promise<CompleteProfileResponse> {
//   const { data } = await apiClient.post(
//     `${AUTH_PREFIX}/complete-profile`,
//     payload
//   );

//   return data;
// }

import {
  CompleteProfileRequest,
  CompleteProfileResponse,
} from "../types/profile.types";

export async function completeProfile(
  payload: CompleteProfileRequest
): Promise<CompleteProfileResponse> {
  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  return {
    success: true,
    message: "Profile completed successfully",
    userId: "USER001",
  };
}