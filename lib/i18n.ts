import { useState, useEffect } from 'react';
import { browser } from 'wxt/browser';

import de from '@/locales/de.json';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import ru from '@/locales/ru.json';
import tr from '@/locales/tr.json';
import zh from '@/locales/zh_CN.json';
import type { Language } from '@/types';

import { INLINE_TRANSLATIONS, type InlineLanguage } from './inlineTranslations';

export type { Language } from '@/types';

export const SUPPORTED_LANGUAGES: readonly Language[] = [
  'en',
  'zh',
  'ja',
  'ko',
  'es',
  'fr',
  'de',
  'ru',
  'tr',
];

const messages: Record<Language, typeof en> = { en, zh, tr, ja, ko, es, fr, de, ru };
const dateLocales: Record<Language, string> = {
  en: 'en-US',
  zh: 'zh-CN',
  tr: 'tr-TR',
  ja: 'ja-JP',
  ko: 'ko-KR',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ru: 'ru-RU',
};

export type TranslationKey = keyof typeof en;
type TextFactory = () => string;

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && SUPPORTED_LANGUAGES.includes(value as Language);
}

function isInlineLanguage(lang: Language): lang is InlineLanguage {
  return lang !== 'en' && lang !== 'zh' && lang !== 'tr';
}

export function getDateLocale(lang: Language): string {
  return dateLocales[lang] || dateLocales.en;
}

export async function getSavedLanguage(): Promise<Language> {
  const data = await browser.storage.local.get('language');
  if (isLanguage(data.language)) return data.language;

  const browserLang = (browser.i18n?.getUILanguage?.() || navigator.language || 'en').toLowerCase();
  for (const code of ['zh', 'tr', 'ja', 'ko', 'es', 'fr', 'de', 'ru']) {
    if (browserLang.startsWith(code)) return code as Language;
  }
  return 'en';
}

export async function setSavedLanguage(lang: Language): Promise<void> {
  await browser.storage.local.set({ language: lang });
}

/**
 * Selects one of the three original inline translations, or uses the generated
 * translation memory for the six newly supported interface languages.
 */
export function localize(
  lang: Language,
  enText: TextFactory,
  trText: TextFactory,
  zhText: TextFactory
): string {
  if (lang === 'en') return enText();
  if (lang === 'tr') return trText();
  if (lang === 'zh') return zhText();

  const english = enText();
  if (isInlineLanguage(lang)) {
    return INLINE_TRANSLATIONS[lang].plain[english] || english;
  }
  return english;
}

/**
 * Interpolated inline messages use stable translation-memory IDs so translated
 * word order and plural rules are preserved for every supported language.
 */
export function localizeTemplate(
  lang: Language,
  id: string,
  values: Array<string | number | undefined>,
  enText: TextFactory,
  trText: TextFactory,
  zhText: TextFactory
): string {
  if (lang === 'en') return enText();
  if (lang === 'tr') return trText();
  if (lang === 'zh') return zhText();

  if (isInlineLanguage(lang)) {
    const template = INLINE_TRANSLATIONS[lang].templates[id];
    if (template) {
      return template.replace(/\{(\d+)\}/g, (_match, index: string) => {
        const value = values[Number(index)];
        return value === undefined ? '' : String(value);
      });
    }
  }
  return enText();
}

export function useI18n() {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    getSavedLanguage().then(setLangState);

    const handleStorageChange = (
      changes: { [key: string]: { newValue?: unknown } },
      areaName?: string
    ) => {
      if (areaName === 'local' && isLanguage(changes.language?.newValue)) {
        setLangState(changes.language.newValue);
      }
    };

    if (browser.storage?.onChanged) {
      browser.storage.onChanged.addListener(handleStorageChange);
    }

    return () => {
      if (browser.storage?.onChanged) {
        browser.storage.onChanged.removeListener(handleStorageChange);
      }
    };
  }, []);

  const changeLanguage = async (newLang: Language) => {
    setLangState(newLang);
    await setSavedLanguage(newLang);
  };

  const t = (key: TranslationKey, params?: Record<string, string | number>): string => {
    const dict = messages[lang] || en;
    let text = (dict as any)[key] || (en as any)[key] || key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, String(v));
      }
    }
    return text;
  };

  return { lang, setLang: changeLanguage, t };
}
