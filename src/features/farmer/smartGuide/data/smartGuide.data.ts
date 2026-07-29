import {
  SmartGuide,
  CropAdvisory,
  PestDisease,
  CalendarTask,
  FarmingTask,
  IrrigationPlan,
  FertilizerRecommendation,
  SoilHealth,
  WeatherInfo,
  AIQuickAction,
} from "../types";


export const SMART_GUIDE_MENU: SmartGuide[] = [

  {
    id: "1",
    title: "Crop Advisory",
    description: "Personalized farming recommendations",
    icon: "leaf",
    route: "/smart-guide/crop-advisory",
    color: "#4CAF50",
  },

  {
    id: "2",
    title: "Pest & Disease",
    description: "Identify crop diseases",
    icon: "bug",
    route: "/smart-guide/pest-disease",
    color: "#F44336",
  },

  {
    id: "3",
    title: "Crop Calendar",
    description: "Seasonal farming schedule",
    icon: "calendar",
    route: "/crop-calender",
    color: "#2196F3",
  },


  {
    id: "4",
    title: "Farming Tasks",
    description: "Today's activities",
    icon: "clipboard",
    route: "/farmingTasks",
    color: "#FF9800",
  },


  {
    id: "5",
    title: "Irrigation Planner",
    description: "Smart water management",
    icon: "water",
    route: "/irrigationPlanner",
    color: "#03A9F4",
  },


  {
    id: "6",
    title: "Fertilizer Recommendation",
    description: "Get fertilizer suggestions",
    icon: "flask",
    route: "/fertilizerRecommendation",
    color: "#8BC34A",
  },


  {
    id: "7",
    title: "Soil Health",
    description: "Monitor soil nutrients",
    icon: "earth",
    route: "/soilHealth/soil-health",
    color: "#795548",
  },


  {
    id: "8",
    title: "AI Assistant",
    description: "Ask farming questions",
    icon: "chatbubbles",
    route: "/aiAssistant",
    color: "#673AB7",
  },

];



export const IRRIGATION_PLANS: IrrigationPlan[] = [

  {
    id: "1",
    crop: "Wheat",
    field: "Field A",
    waterLevel: "70%",
    nextIrrigation: "Tomorrow",
    status: "Scheduled",
  },

];



export const FERTILIZER_RECOMMENDATIONS:
FertilizerRecommendation[] = [

  {
    id: "1",
    crop: "Wheat",
    fertilizerName: "Urea + DAP",
    quantity: "50 kg/acre",
    applicationTime: "After first irrigation",
    status: "Recommended",
  },

];



export const SOIL_HEALTH_DATA: SoilHealth[] = [

  {
    id: "1",
    soilType: "Loamy Soil",
    nitrogen: "High",
    phosphorus: "Medium",
    potassium: "Good",
    ph: "6.8",
    status: "Healthy",
  },

];



export const WEATHER_INFO: WeatherInfo[] = [

  {
    id: "1",
    location: "Hingona",
    temperature: "28°C",
    humidity: "65%",
    rainfall: "20%",
    condition: "Cloudy",
  },

];



export const AI_QUICK_ACTIONS: AIQuickAction[] = [

  {
    id: "1",
    title: "Crop Disease",
    icon: "bug",
    prompt: "Check crop disease",
  },

  {
    id: "2",
    title: "Fertilizer Advice",
    icon: "flask",
    prompt: "Suggest fertilizer",
  },

  {
    id: "3",
    title: "Weather Advice",
    icon: "cloud",
    prompt: "Weather based farming advice",
  },

];