import React, { createContext, useContext } from 'react';
import {
  NON_DEFAULT_LOCALES,
  TRANSLATIONS,
  type Locale,
  type UIStrings,
} from './translations';
import type { RoutePath } from '../components/Navbar';

/**
 * 从 URL pathname 解析出语言代码与不含语言前缀的裸路径
 * 例："/es/blueprints/notion-ecom-radar-agent" -> { locale: 'es', basePath: '/blueprints/notion-ecom-radar-agent' }
 * 例："/tools/calculators" -> { locale: 'en', basePath: '/tools/calculators' }
 */
export function parseLocaleFromPath(pathname: string): {
  locale: Locale;
  basePath: string;
} {
  const lowered = (pathname || '/').toLowerCase();
  const clean = lowered.length > 1 && lowered.endsWith('/') ? lowered.slice(0, -1) : lowered;
  for (const loc of NON_DEFAULT_LOCALES) {
    if (clean === `/${loc}`) {
      return { locale: loc, basePath: '/' };
    }
    if (clean.startsWith(`/${loc}/`)) {
      return { locale: loc, basePath: clean.slice(loc.length + 1) || '/' };
    }
  }
  return { locale: 'en', basePath: clean || '/' };
}

/** 构造带语言前缀的完整 URL 路径（英文默认无前缀，小语种带 /es, /de, /fr, /ja） */
export function localizePath(basePath: RoutePath, locale: Locale): string {
  if (locale === 'en') return basePath;
  return basePath === '/' ? `/${locale}` : `/${locale}${basePath}`;
}

interface I18nContextValue {
  locale: Locale;
  t: UIStrings;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  t: TRANSLATIONS.en,
  setLocale: () => {},
});

export const I18nProvider: React.FC<{
  locale: Locale;
  setLocale: (next: Locale) => void;
  children: React.ReactNode;
}> = ({ locale, setLocale, children }) => {
  return (
    <I18nContext.Provider value={{ locale, t: TRANSLATIONS[locale], setLocale }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n() {
  return useContext(I18nContext);
}
