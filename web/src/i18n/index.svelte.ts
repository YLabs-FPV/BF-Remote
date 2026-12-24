import enTranslations from "./locales/en.json";
import esTranslations from "./locales/es.json";
import ukTranslations from "./locales/uk.json";

export const languages = {
  en: "English",
  es: "Español",
  uk: "Українська",
} as const;

export type Language = keyof typeof languages;

export const defaultLang: Language = "en";

// Typed against English, so a key missing from another locale fails the typecheck.
const ui: Record<Language, typeof enTranslations> = {
  en: enTranslations,
  es: esTranslations,
  uk: ukTranslations,
};

const STORAGE_KEY = "preferred-language";

function isLanguage(value: string | null): value is Language {
  return value !== null && Object.hasOwn(languages, value);
}

/** Saved choice first, then the browser's languages, then English. */
function detectLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (isLanguage(saved)) return saved;
  for (const tag of navigator.languages) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLanguage(base)) return base;
  }
  return defaultLang;
}

const initial = detectLanguage();
let current = $state<Language>(initial);
document.documentElement.lang = initial;

export function getLanguage(): Language {
  return current;
}

/** Switches in place: a page reload would end an active sharing session. */
export function setLanguage(lang: Language): void {
  current = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
}

function getNestedValue(obj: unknown, path: string): string | undefined {
  const value = path
    .split(".")
    .reduce<any>((acc, part) => acc?.[part], obj);
  return typeof value === "string" ? value : undefined;
}

/** Reads the current language, so templates using it update when it changes. */
export function t(
  key: string,
  params: Record<string, string | number> = {},
): string {
  const text =
    getNestedValue(ui[current], key) ??
    getNestedValue(ui[defaultLang], key) ??
    key;
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    String(params[name] ?? match),
  );
}
