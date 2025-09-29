import type { User, Group, Expense } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userImages = {
  'user-1': PlaceHolderImages.find(img => img.id === 'user-1')?.imageUrl || '',
  'user-2': PlaceHolderImages.find(img => img.id === 'user-2')?.imageUrl || '',
  'user-3': PlaceHolderImages.find(img => img.id === 'user-3')?.imageUrl || '',
  'user-4': PlaceHolderImages.find(img => img.id === 'user-4')?.imageUrl || '',
}

export const initialUsers: User[] = [
  { id: 'user-1', name: 'You', avatarUrl: userImages['user-1'] },
  { id: 'user-2', name: 'John Doe', avatarUrl: userImages['user-2'] },
  { id: 'user-3', name: 'Emily Smith', avatarUrl: userImages['user-3'] },
  { id: 'user-4', name: 'Mike Johnson', avatarUrl: userImages['user-4'] },
];

export const initialGroups: Group[] = [
  {
    id: 'group-1',
    name: 'Trip to Bali',
    members: ['user-1', 'user-2', 'user-3'],
  },
  {
    id: 'group-2',
    name: 'Apartment Bills',
    members: ['user-1', 'user-4'],
  },
];

export const initialExpenses: Expense[] = [
  {
    id: 'exp-1',
    groupId: 'group-1',
    description: 'Dinner at Beach Club',
    amount: 90,
    paidBy: 'user-2',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Food',
    splits: [
      { userId: 'user-1', amount: 30 },
      { userId: 'user-2', amount: 30 },
      { userId: 'user-3', amount: 30 },
    ],
  },
  {
    id: 'exp-2',
    groupId: 'group-1',
    description: 'Scooter Rental',
    amount: 50,
    paidBy: 'user-1',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Transport',
    splits: [
      { userId: 'user-1', amount: 25 },
      { userId: 'user-2', amount: 25 },
    ],
  },
  {
    id: 'exp-3',
    groupId: 'group-2',
    description: 'Electricity Bill',
    amount: 120,
    paidBy: 'user-4',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Utilities',
    splits: [
      { userId: 'user-1', amount: 60 },
      { userId: 'user-4', amount: 60 },
    ],
  },
  {
    id: 'exp-4',
    groupId: 'group-1',
    description: 'Surfing Lessons',
    amount: 100,
    paidBy: 'user-3',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Entertainment',
    splits: [
      { userId: 'user-3', amount: 100 },
    ],
  },
];
