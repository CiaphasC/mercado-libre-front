/*
 * Currency Context mantiene el estado global de su dominio y lo expone a través de React Context para evitar prop drilling.
 * Currency Context actúa como puente entre persistencia local y componentes que necesitan datos consistentes.
 */
import { createContext, useContext, useState, ReactNode } from "react";

// Provider de Currency Context: expone el valor global y orquesta la lógica compartida.
export type CurrencyCode = "PEN" | "MXN" | "USD";

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  exchangeRates: Record<CurrencyCode, number>;
  currencySymbols: Record<CurrencyCode, string>;
}

// Inicialización de CurrencyContext: define provider, valores por defecto y handlers globales.
const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Tasas de cambio base (PEN = 1)
const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  PEN: 1,
  MXN: 5.4, // 1 PEN ≈ 5.4 MXN
  USD: 0.27, // 1 PEN ≈ 0.27 USD
};

const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  PEN: "S/",
  MXN: "$",
  USD: "$",
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<CurrencyCode>("MXN");

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        exchangeRates: EXCHANGE_RATES,
        currencySymbols: CURRENCY_SYMBOLS,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrencyContext = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrencyContext must be used within CurrencyProvider");
  }
  return context;
};
