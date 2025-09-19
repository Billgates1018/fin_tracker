"use client";

import { ThemeProvider } from '@/context/theme-context';
import { FinancialProvider } from '@/context/financial-context';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <FinancialProvider>{children}</FinancialProvider>
    </ThemeProvider>
  );
}
