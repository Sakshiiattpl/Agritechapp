import {
  PermissionStatus,
} from "expo-modules-core";

export type PermissionType =
  | "camera"
  | "location"
  | "notification"
  | "mediaLibrary"
  | "microphone";

export interface PermissionItem {
  key: PermissionType;

  title: string;

  description: string;
  icon : string;

  required: boolean;

  granted: boolean;

  status?: PermissionStatus;
}

export interface PermissionResult {
  granted: boolean;

  status: PermissionStatus;
}