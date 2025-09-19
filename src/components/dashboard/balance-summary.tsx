"use client";

import { useEffect, useState } from 'react';
import { ArrowDownCircle, ArrowUpCircle, DollarSign, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFinancials } from '@/context/financial-context';
import { convertCurrency } from '@/ai/flows/currency-conversion';
import { formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function BalanceSummary() {
  const { transactions, baseCurrency } = useFinancials();
  const [balances, setBalances] = useState({ income: 0, expenses: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const calculateBalances = async () => {
      setIsLoading(true);
      let totalIncome = 0;
      let totalExpenses = 0;

      if (transactions.length === 0) {
        setBalances({ income: 0, expenses: 0 });
        setIsLoading(false);
        return;
      }

      const conversionPromises = transactions.map(async (t) => {
        let amount = t.amount;
        if (t.currency !== baseCurrency) {
          try {
            const result = await convertCurrency({
              amount: t.amount,
              fromCurrency: t.currency,
              toCurrency: baseCurrency,
            });
            amount = result.convertedAmount;
          } catch (error) {
            console.error('Currency conversion failed:', error);
            // In a real app, you might want to show an error or skip this transaction
            amount = 0; 
          }
        }
        if (t.type === 'income') {
          totalIncome += amount;
        } else {
          totalExpenses += amount;
        }
      });

      await Promise.all(conversionPromises);

      setBalances({ income: totalIncome, expenses: totalExpenses });
      setIsLoading(false);
    };

    calculateBalances();
  }, [transactions, baseCurrency]);

  const netBalance = balances.income - balances.expenses;

  const summaryCards = [
    { title: 'Total Income', value: balances.income, icon: ArrowUpCircle, color: 'text-green-500' },
    { title: 'Total Expenses', value: balances.expenses, icon: ArrowDownCircle, color: 'text-red-500' },
    { title: 'Net Balance', value: netBalance, icon: DollarSign, color: netBalance >= 0 ? 'text-primary' : 'text-destructive' },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {summaryCards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className={`h-5 w-5 text-muted-foreground ${card.color}`} />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-3/4" />
            ) : (
              <div className="text-2xl font-bold">
                {formatCurrency(card.value, baseCurrency)}
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              {isLoading ? <Skeleton className="mt-2 h-4 w-1/2" /> : `In your selected currency (${baseCurrency})`}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
