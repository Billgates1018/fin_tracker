export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  currency: string;
  category: string;
  description: string;
  date: Date;
};

export type Budget = {
  id: string;
  category: string;
  amount: number;
  currency: string;
};
