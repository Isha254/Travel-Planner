import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrency, selectLanguage } from '@/redux/selectors';
import { syncCurrencySettings } from '@/utils/currency';

/**
 * Keeps formatCurrency in sync with Redux preferences.
 */
export default function CurrencySync() {
  const currency = useSelector(selectCurrency);
  const language = useSelector(selectLanguage);

  useEffect(() => {
    syncCurrencySettings({ currency, language });
  }, [currency, language]);

  return null;
}
