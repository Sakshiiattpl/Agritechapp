import { useState } from "react";
import { router } from "expo-router";

import { LANGUAGES } from "../data/languages";

import {
  saveLanguage,
} from "../services/language.service";

export default function useLanguage() {
  const [selected, setSelected] = useState("en");

  function onContinue() {
    saveLanguage(selected);

    router.replace(

      "/(onboarding)"

    );
  }

  return {
    languages: LANGUAGES,
    selected,
    setSelected,
    onContinue,
  };
}