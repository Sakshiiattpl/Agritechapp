import type {
  ContactInfo,
  FAQ,
  SupportOption,
} from "../types";

export const SUPPORT_OPTIONS: SupportOption[] = [
  {
    id: "1",
    title: "Frequently Asked Questions",
    subtitle: "Browse common questions",
    icon: "help-circle",
    color: "#2E7D32",
    route: "/(farmer)/help/faq",
  },
  {
    id: "2",
    title: "Call Support",
    subtitle: "+91 9876543210",
    icon: "call",
    color: "#1976D2",
    action: "call",
  },
  {
    id: "3",
    title: "WhatsApp Support",
    subtitle: "Chat with our team",
    icon: "logo-whatsapp",
    color: "#25D366",
    action: "whatsapp",
  },
  {
    id: "4",
    title: "Email Support",
    subtitle: "support@attplgroup.com",
    icon: "mail",
    color: "#E53935",
    action: "email",
  },
];

export const FAQS: FAQ[] = [
  {
    id: "1",
    question: "How do I test my soil?",
    answer:
      "Use the Soil Health section or book a soil testing service through the app.",
  },
  {
    id: "2",
    question: "How can I sell my crops?",
    answer:
      "Open Marketplace and create a new crop listing with quantity and price.",
  },
  {
    id: "3",
    question: "How do I apply for government schemes?",
    answer:
      "Visit the Government Schemes module to view available schemes and eligibility.",
  },
  {
    id: "4",
    question: "How can I contact ATTPL Agritech?",
    answer:
      "You can call, email, or WhatsApp our support team from this screen.",
  },
];

export const CONTACT: ContactInfo = {
  phone: "+91 9876543210",
  email: "support@attplgroup.com",
  whatsapp: "+919876543210",
  website: "https://www.attplgroup.com",
};