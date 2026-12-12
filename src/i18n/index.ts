import { SITE_URL } from "../consts";
import type { LocaleCode, LocaleMeta, PageSlug, SiteCopy } from "./types";
import { en } from "./locales/en";
import { tr } from "./locales/tr";

export const DEFAULT_LOCALE: LocaleCode = "en";

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  {
    code: "en",
    shortLabel: "EN",
    nativeName: "English",
    ogLocale: "en_US",
    hasLocalizedScreens: true,
  },
  {
    code: "tr",
    shortLabel: "TR",
    nativeName: "Türkçe",
    ogLocale: "tr_TR",
    hasLocalizedScreens: true,
  },
];

const DICTIONARIES: Record<LocaleCode, SiteCopy> = {
  en,
  tr,
};

export function getCopy(locale: LocaleCode): SiteCopy {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function getLocaleMeta(locale: LocaleCode): LocaleMeta {
  return (
    SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0]
  );
}

export function getNonDefaultLocales(): LocaleCode[] {
  return SUPPORTED_LOCALES.map((l) => l.code).filter(
    (code) => code !== DEFAULT_LOCALE,
  );
}

export function localizedPath(locale: LocaleCode, page: PageSlug): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  if (page === "index") {
    return prefix === "" ? "/" : `${prefix}/`;
  }
  return `${prefix}/${page}.html`;
}

export function absoluteUrl(locale: LocaleCode, page: PageSlug): string {
  return `${SITE_URL}${localizedPath(locale, page)}`;
}

export function getAlternateLinks(page: PageSlug): {
  hreflang: string;
  href: string;
}[] {
  const links = SUPPORTED_LOCALES.map((l) => ({
    hreflang: l.code,
    href: absoluteUrl(l.code, page),
  }));
  links.push({
    hreflang: "x-default",
    href: absoluteUrl(DEFAULT_LOCALE, page),
  });
  return links;
}

export function screenPath(locale: LocaleCode, filename: string): string {
  const meta = getLocaleMeta(locale);
  const folder = meta.hasLocalizedScreens ? locale : DEFAULT_LOCALE;
  return `/screens/${folder}/${filename}`;
}
