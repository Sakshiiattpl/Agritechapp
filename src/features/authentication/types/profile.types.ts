export interface CompleteProfileRequest {
  name: string;

  mobile: string;

  email?: string;

  state: string;

  district: string;

  farmerType: FarmerType;
}

export interface CompleteProfileResponse {
  success: boolean;

  message: string;

  userId: string;
}

export type FarmerType =
  | "INDIVIDUAL"
  | "FPO"
  | "TENANT"
  | "LANDOWNER"
  | "AGRI_ENTREPRENEUR";

export interface SelectOption {
  label: string;

  value: string;
}