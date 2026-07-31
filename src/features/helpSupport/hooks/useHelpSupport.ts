import { useEffect, useState } from "react";

import HelpSupportService from "../services/helpSupport.service";

import type {
  ContactInfo,
  FAQ,
  SupportOption,
} from "../types";

export default function useHelpSupport() {
  const [refreshing, setRefreshing] =
    useState(false);

  const [supportOptions, setSupportOptions] =
    useState<SupportOption[]>([]);

  const [faqs, setFaqs] =
    useState<FAQ[]>([]);

  const [contact, setContact] =
    useState<ContactInfo | null>(null);

  const load = async () => {
    const data =
      await HelpSupportService.getHelpSupport();

    setSupportOptions(data.supportOptions);
    setFaqs(data.faqs);
    setContact(data.contact);
  };

  useEffect(() => {
    load();
  }, []);

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return {
    refreshing,
    refresh,
    supportOptions,
    faqs,
    contact,
  };
}