import { useAppStore } from '../store/useAppStore';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import es from '../locales/es.json';

const translations = { en, hi, es } as const;

export type LanguageCode = keyof typeof translations;

export function useTranslation() {
  const { language } = useAppStore();
  const locale = (language || 'en') as LanguageCode;
  const dict = translations[locale] || translations.en;

  const t = (path: string, variables?: Record<string, string | number>): string => {
    const keys = path.split('.');
    let current: any = dict;

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        // Fallback to English dictionary
        let fallback: any = translations.en;
        let foundFallback = true;
        for (const fKey of keys) {
          if (fallback && typeof fallback === 'object' && fKey in fallback) {
            fallback = fallback[fKey];
          } else {
            foundFallback = false;
            break;
          }
        }
        if (foundFallback) {
          current = fallback;
        } else {
          current = path; // Return the path key as fallback
        }
        break;
      }
    }

    if (typeof current !== 'string') {
      return path;
    }

    let result = current;
    if (variables) {
      Object.entries(variables).forEach(([key, value]) => {
        result = result.replace(new RegExp(`{${key}}`, 'g'), String(value));
      });
    }

    return result;
  };

  return { t, locale };
}
export default useTranslation;
