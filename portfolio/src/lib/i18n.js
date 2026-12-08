import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enTranslations from "../locales/en.json";
import esTranslations from "../locales/es.json";
import frTranslations from "../locales/fr.json";

const SUPPORTED_LANGUAGES = ["en", "es", "fr"];

const syncDocumentLang = (lng) => {
  if (typeof document === "undefined") return;
  const normalizedLang = (lng || "en").substring(0, 2).toLowerCase();
  document.documentElement.lang = SUPPORTED_LANGUAGES.includes(normalizedLang)
    ? normalizedLang
    : "en";
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      es: {
        translation: esTranslations,
      },
      fr: {
        translation: frTranslations,
      },
    },
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: "en",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  })
  .then(() => {
    syncDocumentLang(i18n.resolvedLanguage || i18n.language);
  });

i18n.on("languageChanged", (lng) => {
  syncDocumentLang(lng);
});

export default i18n;
