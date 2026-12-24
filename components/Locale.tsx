'use client';

import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Language } from '@/data/heritageData';
import dictionary from '@/data/sinhala.json';

export const Locale = createContext<Language>('en');
export const useLanguage = () => useContext(Locale);
const messages: Record<string, string> = dictionary;
export function translate<T>(value: T, language: Language): T {
  if (language !== 'si' || typeof value !== 'string') return value;
  const translated = messages[value.trim()];
  return (typeof translated === 'string' ? value.replace(value.trim(), () => translated) : value) as T;
}
export function formatMessage(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (field, key: string) => String(values[key] ?? field));
}
export function useTranslation() {
  const language = useLanguage();
  return <T,>(value: T) => translate(value, language);
}
export function Text({ children }: { children: ReactNode }) {
  return translate(children, useLanguage());
}
