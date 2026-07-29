import { combineReducers } from "@reduxjs/toolkit";

import authReducer from "./slices/auth/authSlice";
import appReducer from "./slices/app/appSlice";
import themeReducer from "./slices/theme/themeSlice";
import networkReducer from "./slices/auth/networkSlice";
import notificationReducer from "./slices/notification/notificationSlice";
import profileReducer from "./slices/user/profileSlice";
import dashboardReducer from "@/features/dashboard/redux/dashboardSlice";
import farmerReducer from "@/features/farmer/redux/farmer.slice";
import cropRecommendationReducer from "@/features/farmer/cropRecommendation/redux/cropRecommendation.slice";
import soilHealthReducer
from "@/features/farmer/soilHealth/redux/soilHealth.slice";
import weatherReducer
from "@/features/farmer/weather/redux/weather.slice";
import aiReducer
from "@/features/aiAssistant/redux/ai.slice";
import cropAdvisoryReducer from "@/features/farmer/cropAdvisory/redux/cropAdvisory.slice";
import pestDiseaseReducer from "@/features/farmer/pestDisease/redux/pestDisease.slice";


const rootReducer = combineReducers({
  auth: authReducer,
  app: appReducer,
  theme: themeReducer,
  network: networkReducer,
  notifications: notificationReducer,
  profile: profileReducer,
  dashboard: dashboardReducer,
  farmer: farmerReducer,
  cropRecommendation:
    cropRecommendationReducer,
    soilHealth:
soilHealthReducer,
weather:
weatherReducer,
ai: aiReducer,
cropAdvisory: cropAdvisoryReducer,
pestDisease: pestDiseaseReducer,




});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;