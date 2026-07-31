import type {
  AboutApp,
  LanguageOption,
  SettingsGroup,
  SettingsUser,
} from "../types";

export const USER: SettingsUser = {
  id: "1",
  name: "Rajesh Kumar",
  mobile: "9876543210",
  email: "rajesh@gmail.com",
  profileImage: "",
};

export const SETTINGS: SettingsGroup[] = [
  {
    id: "1",
    title: "Account",
    items: [
      {
        id: "1",
        title: "Language",
        subtitle: "English",
        icon: "language",
        color: "#2E7D32",
        route: "/(farmer)/settings/language",
        type: "navigation",
      },
      {
        id: "2",
        title: "Change Password",
        subtitle: "Update account password",
        icon: "lock-closed",
        color: "#1976D2",
        route: "/(farmer)/settings/change-password",
        type: "navigation",
      },
    ],
  },

  {
    id: "2",
    title: "Preferences",
    items: [
      {
        id: "3",
        title: "Push Notifications",
        icon: "notifications",
        color: "#FB8C00",
        type: "switch",
        value: true,
      },
      {
        id: "4",
        title: "Dark Mode",
        icon: "moon",
        color: "#8E24AA",
        type: "switch",
        value: false,
      },
    ],
  },

  {
    id: "3",
    title: "About",
    items: [
      {
        id: "5",
        title: "Privacy Policy",
        icon: "shield-checkmark",
        color: "#2E7D32",
        route: "/(farmer)/settings/privacy",
        type: "navigation",
      },
      {
        id: "6",
        title: "About App",
        icon: "information-circle",
        color: "#1976D2",
        route: "/(farmer)/settings/about",
        type: "navigation",
      },
    ],
  },
];

export const LANGUAGES: LanguageOption[] = [
  {
    id: "1",
    name: "English",
    code: "en",
    selected: true,
  },
  {
    id: "2",
    name: "Hindi",
    code: "hi",
    selected: false,
  },
];

export const ABOUT: AboutApp = {
  appName: "ATTPL Agritech",
  version: "1.0.0",
  company: "ATTPL HOLDCO",
  website: "www.attplgroup.com",
  email: "support@attplgroup.com",
};