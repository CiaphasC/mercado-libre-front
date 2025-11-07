/*
 * Use Currency encapsula reglas de negocio reutilizables dentro de un hook para que los componentes se mantengan limpios.
 * Use Currency abstrae la interacción con APIs o side-effects para que las vistas sólo piensen en renderizar.
 */
// Hook use Currency: ofrece una API declarativa para consumir la funcionalidad encapsulada.
import currency from "currency.js";
import { useCurrencyContext } from "@/contexts/CurrencyContext";

// Hook useCurrency: expone una API reutilizable para encapsular lógica fuera del JSX.
export const useCurrency = () => {
  const { currency: currentCurrency, setCurrency, exchangeRates, currencySymbols } = useCurrencyContext();

  const convertPrice = (priceInPEN: number): number => {
    const rate = exchangeRates[currentCurrency];
    return currency(priceInPEN, { precision: 2 }).multiply(rate).value;
  };

  const formatPrice = (priceInPEN: number): string => {
    const convertedPrice = convertPrice(priceInPEN);
    const symbol = currencySymbols[currentCurrency];
    
    return currency(convertedPrice, {
      symbol,
      precision: currentCurrency === "MXN" ? 2 : 0,
      separator: ",",
      decimal: ".",
      pattern: `${symbol} #`,
    }).format();
  };

  return {
    currentCurrency,
    setCurrency,
    convertPrice,
    formatPrice,
    currencySymbol: currencySymbols[currentCurrency],
  };
};
