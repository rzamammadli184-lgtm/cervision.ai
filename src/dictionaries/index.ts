import type { Locale } from "../i18n";
import { i18n } from "../i18n";

const dictionaries: Record<string, () => Promise<any>> = {
  az: () => import("./az.json").then((module) => module.default),
  en: () => import("./en.json").then((module) => module.default),
  nl: () => import("./nl.json").then((module) => module.default),
  de: () => import("./de.json").then((module) => module.default),
  uz: () => import("./uz.json").then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
  const loader = dictionaries[locale] || dictionaries[i18n.defaultLocale];
  return loader();
};
