export const i18n = {
  defaultLocale: "az",
  locales: ["az", "en", "nl", "de", "uz"],
} as const;

export type Locale = (typeof i18n)["locales"][number];
