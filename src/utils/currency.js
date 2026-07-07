const LOCALE_MAP = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  hi: 'hi-IN',
};

let activeSettings = {
  currency: 'USD',
  language: 'en',
};

/**
 * Sync formatter defaults from Redux settings.
 */
export const syncCurrencySettings = ({ currency, language } = {}) => {
  if (currency) activeSettings.currency = currency;
  if (language) activeSettings.language = language;
};

/**
 * Format a number as currency using app settings or explicit overrides.
 */
export const formatCurrency = (amount, currency, locale) => {
  const resolvedCurrency = currency ?? activeSettings.currency;
  const resolvedLocale = locale ?? LOCALE_MAP[activeSettings.language] ?? 'en-US';

  return new Intl.NumberFormat(resolvedLocale, {
    style: 'currency',
    currency: resolvedCurrency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount ?? 0);
};
