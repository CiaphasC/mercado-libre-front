/*
 * Currency Selector arma una sección específica del layout y orquesta los subcomponentes necesarios.
 * El módulo mantiene su responsabilidad acotada para facilitar pruebas y refactors.
 */
import { CurrencyCode, useCurrencyContext } from "@/contexts/CurrencyContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CurrencySelector = () => {
  const { currency, setCurrency, currencySymbols } = useCurrencyContext();

  return (
    <Select value={currency} onValueChange={(value) => setCurrency(value as CurrencyCode)}>
      <SelectTrigger className="w-[120px] h-9 text-sm">
        <SelectValue placeholder="Divisa" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="MXN">
          {currencySymbols.MXN} MXN
        </SelectItem>
        <SelectItem value="USD">
          {currencySymbols.USD} USD
        </SelectItem>
        <SelectItem value="PEN">
          {currencySymbols.PEN} PEN
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default CurrencySelector;
