import { ImageSourcePropType } from "react-native";

export interface OnboardingItem {
  id: string;

  title: string;

  description: string;

  image: ImageSourcePropType;

  primaryColor: string;

  backgroundColor: string;
}