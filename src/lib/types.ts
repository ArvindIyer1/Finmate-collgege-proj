export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Other'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Split = {
  userId: string;
  amount: number;
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
  category: Category;
  paidBy: string; // userId
  splits: Split[];
  groupId: string;
  receiptImageUrl?: string;
};

export type Group = {
  id: string;
  name: string;
  members: string[]; // array of userIds
};
