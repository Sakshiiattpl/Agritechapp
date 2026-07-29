import {
  PermissionItem,
} from "../../../permissions/types/permission.types";

export const REQUIRED_PERMISSIONS: PermissionItem[] =
  [
    {
      key: "camera",
      title: "Camera",
      icon: "📷",

      description:
        "Scan crops, detect diseases and use face verification.",

      required: false,

      granted: false,
    },

    {
      key: "location",

      title: "Location",
      icon: "📍",

      description:
        "Get weather updates, nearby services and logistics.",

      required: true,

      granted: false,
    },

    {
      key: "notification",

      title: "Notifications",

      icon:  "🔔",

      description:
        "Receive order updates, alerts and reminders.",

      required: true,

      granted: false,
    },

    {
      key: "mediaLibrary",

      title: "Media Library",
      
      icon:   "🖼️",

      description:
        "Upload crop images and profile photos.",

      required: true,

      granted: false,
    },

    {
      key: "microphone",

      title: "Microphone",
      
      icon:  "🎤",

      description:
        "Talk with AI Assistant using voice.",

      required: false,

      granted: false,
    },
  ];