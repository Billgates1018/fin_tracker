'use client';

import { BalanceSummary } from '@/components/dashboard/balance-summary';
import { Budgets } from '@/components/dashboard/budgets';
import { TransactionsTable } from '@/components/dashboard/transactions-table';

export default function DashboardPage() {
  return (
    <>
      <BalanceSummary />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TransactionsTable />
        </div>
        <div>
          <Budgets />
        </div>
      </div>
    </>
  );
}
