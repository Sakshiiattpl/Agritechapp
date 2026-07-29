export interface CropCategory {
  id: string;
  name: string;
  icon: string;
}

export interface DashboardUser {
  id: string;
  name: string;
  village: string;
  state: string;
  avatar?: string;
}


export interface CropRecommendation {
  id: string;

  cropName: string;

  image: string;

  season: string;

  soilType: string;

  waterRequirement: string;

  duration: string;

  profitability: string;

  suitability: number;
}

export interface SoilType {
  id: string;
  name: string;
}

export interface Season {
  id: string;
  name: string;
}