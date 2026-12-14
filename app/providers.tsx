'use client';

import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';

const supportedLocales = ['en', 'sv', 'de'] as const;

const getInitialLocale = () => {
  const savedLocale = window.localStorage.getItem('i18nextLng');
  if (savedLocale) {
    const normalizedSavedLocale = savedLocale.split('-')[0];
    if (supportedLocales.includes(normalizedSavedLocale as (typeof supportedLocales)[number])) {
      return normalizedSavedLocale;
    }
  }

  const browserLocales = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const browserLocale of browserLocales) {
    const normalizedBrowserLocale = browserLocale.split('-')[0];
    if (supportedLocales.includes(normalizedBrowserLocale as (typeof supportedLocales)[number])) {
      return normalizedBrowserLocale;
    }
  }

  return 'en';
};

export default function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const clientLocale = getInitialLocale();

    const syncDocumentLocale = (locale?: string) => {
      const activeLocale = locale || i18n.resolvedLanguage || i18n.language || 'en';
      document.documentElement.lang = activeLocale.split('-')[0];
    };

    if (i18n.resolvedLanguage !== clientLocale) {
      void i18n.changeLanguage(clientLocale).then(() => {
        syncDocumentLocale(clientLocale);
        setMounted(true);
      });
    } else {
      syncDocumentLocale(clientLocale);
      setMounted(true);
    }

    i18n.on('languageChanged', syncDocumentLocale);

    return () => {
      i18n.off('languageChanged', syncDocumentLocale);
    };
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
}
