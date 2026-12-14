import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../locales/en/translation.json';
import sv from '../locales/sv/translation.json';
import de from '../locales/de/translation.json';
const resources = {
  en: { translation: en },
  sv: { translation: sv },
  de: { translation: de },
};

const supportedLocales = ['en', 'sv', 'de'] as const;

const getInitialLocale = () => {
  if (typeof window === 'undefined') return undefined;

  const savedLocale = window.localStorage.getItem('i18nextLng');
  if (savedLocale) {
    const normalizedSavedLocale = savedLocale.split('-')[0];
    if (supportedLocales.includes(normalizedSavedLocale as (typeof supportedLocales)[number])) {
      return normalizedSavedLocale;
    }
  }

  const browserLocales = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const browserLocale of browserLocales) {
    const normalizedBrowserLocale = browserLocale.split('-')[0];
    if (supportedLocales.includes(normalizedBrowserLocale as (typeof supportedLocales)[number])) {
      return normalizedBrowserLocale;
    }
  }

  return 'en';
};

const initialLocale = getInitialLocale();

if (!i18n.isInitialized) {
  void i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      supportedLngs: ['en', 'sv', 'de'],
      nonExplicitSupportedLngs: true,
      load: 'languageOnly',
      cleanCode: true,
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
        lookupLocalStorage: 'i18nextLng',
      },
    });
}

if (typeof document !== 'undefined') {
  i18n.on('initialized', () => {
    document.documentElement.lang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  });

  i18n.on('languageChanged', (locale) => {
    document.documentElement.lang = locale.split('-')[0];
  });

  if (i18n.isInitialized) {
    document.documentElement.lang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  }
}

export default i18n;
