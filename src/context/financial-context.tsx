"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { Transaction, Budget, TransactionType } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';

// Mock data
const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 3000, currency: 'USD', category: 'salary', description: 'Monthly Salary', date: new Date('2024-07-01') },
  { id: '2', type: 'expense', amount: 50, currency: 'USD', category: 'food', description: 'Groceries', date: new Date('2024-07-05') },
  { id: '3', type: 'expense', amount: 25, currency: 'EUR', category: 'transport', description: 'Train ticket', date: new Date('2024-07-06') },
  { id: '4', type: 'expense', amount: 1200, currency: 'USD', category: 'housing', description: 'Rent', date: new Date('2024-07-01') },
  { id: '5', type: 'income', amount: 500, currency: 'CAD', category: 'freelance', description: 'Side project', date: new Date('2024-07-10') },
];

const mockBudgets: Budget[] = [
  { id: '1', category: 'food', amount: 400, currency: 'USD' },
  { id: '2', category: 'transport', amount: 150, currency: 'USD' },
  { id: '3', category: 'entertainment', amount: 200, currency: 'USD' },
];

interface FinancialContextType {
  transactions: Transaction[];
  budgets: Budget[];
  baseCurrency: string;
  setBaseCurrency: (currency: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'> & { date: Date }) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  getTransactionById: (id: string) => Transaction | undefined;
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

export function FinancialProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', mockTransactions.map(t => ({...t, date: new Date(t.date)})));
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('budgets', mockBudgets);
  const [baseCurrency, setBaseCurrency] = useLocalStorage<string>('baseCurrency', 'USD');

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: new Date().toISOString() };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev =>
      prev.map(t => (t.id === updatedTransaction.id ? updatedTransaction : t))
    );
  };
  
  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const getTransactionById = (id: string) => {
    return transactions.find(t => t.id === id);
  };

  const value = useMemo(() => ({
    transactions,
    budgets,
    baseCurrency,
    setBaseCurrency,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionById,
  }), [transactions, budgets, baseCurrency]);

  return (
    <FinancialContext.Provider value={value}>
      {children}
    </FinancialContext.Provider>
  );
}

export const useFinancials = () => {
  const context = useContext(FinancialContext);
  if (context === undefined) {
    throw new Error('useFinancials must be used within a FinancialProvider');
  }
  return context;
};
