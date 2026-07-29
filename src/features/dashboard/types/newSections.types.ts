export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  route: string;
}

export interface SchemePreview {
  id: string;
  title: string;
  subtitle: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
}

export interface FarmSummary {
  farmArea: string;
  currentCrop: string;
  growthStage: string;
  expectedHarvest: string;
}