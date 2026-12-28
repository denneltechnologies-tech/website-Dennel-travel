import React, { createContext, useContext, useState } from 'react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export type CurrencyCode = 'USD' | 'GHS' | 'EUR' | 'GBP';

const SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  GHS: '₵',
  EUR: '€',
  GBP: '£',
};

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  convertPrice: (usdAmount: number) => number;
  symbol: string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: React.ReactNode }) => {
  const { settings } = useSiteSettings();
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('dennel_currency') as CurrencyCode | null;
    return saved && SYMBOLS[saved] ? saved : 'USD';
  });

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    localStorage.setItem('dennel_currency', c);
  };

  const rates = settings.currencies?.rates || { USD: 1, GHS: 15.5, EUR: 0.92, GBP: 0.79 };

  const convertPrice = (usdAmount: number) => {
    const rate = rates[currency] ?? 1;
    return Math.round(usdAmount * rate);
  };

  const formatPrice = (usdAmount: number) => {
    const converted = convertPrice(usdAmount);
    return `${SYMBOLS[currency]}${converted.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        convertPrice,
        symbol: SYMBOLS[currency],
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: 'USD' as CurrencyCode,
      setCurrency: () => {},
      formatPrice: (n: number) => `$${n.toLocaleString()}`,
      convertPrice: (n: number) => n,
      symbol: '$',
    };
  }
  return ctx;
};
