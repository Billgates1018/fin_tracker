"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFinancials } from '@/context/financial-context';
import { CURRENCIES } from '@/lib/constants';

export function CurrencySelector() {
  const { baseCurrency, setBaseCurrency } = useFinancials();

  return (
    <Select value={baseCurrency} onValueChange={setBaseCurrency}>
      <SelectTrigger className="w-full md:w-[140px]">
        <SelectValue placeholder="Select Currency" />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((currency) => (
          <SelectItem key={currency.value} value={currency.value}>
            {currency.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
