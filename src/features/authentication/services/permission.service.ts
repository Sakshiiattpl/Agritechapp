import * as Camera from "expo-camera";

import * as Location from "expo-location";

import * as Notifications from "expo-notifications";

import * as ImagePicker from "expo-image-picker";
import { PermissionStatus } from "expo-modules-core";

import {
  PermissionResult,
  PermissionType,
} from "../../../permissions/types/permission.types";

class PermissionService {
  async request(
    permission: PermissionType
  ): Promise<PermissionResult> {
    switch (permission) {
      case "camera": {
       const result =
  await Camera.Camera.requestCameraPermissionsAsync();

        return {
          granted: result.granted,
          status: result.status,
        };
      }

      case "location": {
        const result =
          await Location.requestForegroundPermissionsAsync();

        return {
          granted: result.granted,
          status: result.status,
        };
      }

      case "notification": {
        const result =
          await Notifications.requestPermissionsAsync();

        return {
          granted: result.granted,
          status: result.status,
        };
      }

      case "mediaLibrary": {
        const result =
          await ImagePicker.requestMediaLibraryPermissionsAsync();

        return {
          granted: result.granted,
          status: result.status,
        };
      }

      case "microphone": {
        const result =
          await ImagePicker.requestCameraPermissionsAsync();

        return {
          granted: result.granted,
          status: result.status,
        };
      }

      default:
  return {
    granted: false,
    status: PermissionStatus.UNDETERMINED,
  };
    }
  }

  async requestAll(
    permissions: PermissionType[]
  ) {
    return Promise.all(
      permissions.map((permission) =>
        this.request(permission)
      )
    );
  }
}

export default new PermissionService();