"use client";

import { useLanguage } from "@/components/layout/LanguageProvider";
import { copy } from "@/i18n/translations";

export default function T({ k }) {
  const { lang } = useLanguage();
  return copy[lang][k];
}
