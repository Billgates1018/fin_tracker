"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useFinancials } from '@/context/financial-context';
import { convertCurrency } from '@/ai/flows/currency-conversion';
import { formatCurrency, cn } from '@/lib/utils';
import { Skeleton } from '../ui/skeleton';

interface BudgetWithSpending {
  id: string;
  category: string;
  amount: number;
  spending: number;
  currency: string;
}

export function Budgets() {
  const { budgets, transactions, baseCurrency } = useFinancials();
  const [processedBudgets, setProcessedBudgets] = useState<BudgetWithSpending[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const processBudgets = async () => {
      setIsLoading(true);

      if (budgets.length === 0) {
        setProcessedBudgets([]);
        setIsLoading(false);
        return;
      }

      const newProcessedBudgets: BudgetWithSpending[] = await Promise.all(
        budgets.map(async (budget) => {
          const transactionsInBudgetCategory = transactions.filter(
            (t) => t.category === budget.category && t.type === 'expense'
          );

          const spendingPromises = transactionsInBudgetCategory.map(async (t) => {
            if (t.currency === baseCurrency) return t.amount;
            try {
              const result = await convertCurrency({
                amount: t.amount,
                fromCurrency: t.currency,
                toCurrency: baseCurrency,
              });
              return result.convertedAmount;
            } catch {
              return 0;
            }
          });
          
          const totalSpending = (await Promise.all(spendingPromises)).reduce((acc, curr) => acc + curr, 0);

          let budgetAmount = budget.amount;
          if (budget.currency !== baseCurrency) {
            try {
              const result = await convertCurrency({
                amount: budget.amount,
                fromCurrency: budget.currency,
                toCurrency: baseCurrency,
              });
              budgetAmount = result.convertedAmount;
            } catch {
              budgetAmount = 0;
            }
          }

          return {
            id: budget.id,
            category: budget.category,
            amount: budgetAmount,
            spending: totalSpending,
            currency: baseCurrency,
          };
        })
      );
      setProcessedBudgets(newProcessedBudgets);
      setIsLoading(false);
    };

    processBudgets();
  }, [budgets, transactions, baseCurrency]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Budgets</CardTitle>
        <CardDescription>Your spending progress for this month.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))
        ) : processedBudgets.length > 0 ? (
          processedBudgets.map((budget) => {
            const progress = (budget.spending / budget.amount) * 100;
            return (
              <div key={budget.id} className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium capitalize">{budget.category.replace('_', ' ')}</span>
                  <span className={cn(
                    "font-mono text-xs",
                    progress > 100 ? "text-destructive" : "text-muted-foreground"
                  )}>
                    {formatCurrency(budget.spending, budget.currency)} / {formatCurrency(budget.amount, budget.currency)}
                  </span>
                </div>
                <Progress value={Math.min(progress, 100)} />
              </div>
            );
          })
        ) : (
          <p className="text-sm text-muted-foreground text-center">No budgets created yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
