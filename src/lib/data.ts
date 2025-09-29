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
  { id: 'user-2', name: 'Rohan Sharma', avatarUrl: userImages['user-2'] },
  { id: 'user-3', name: 'Priya Patel', avatarUrl: userImages['user-3'] },
  { id: 'user-4', name: 'Arjun Mehta', avatarUrl: userImages['user-4'] },
];

export const initialGroups: Group[] = [
  {
    id: 'group-1',
    name: 'Trip to Goa',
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
    description: 'Dinner at Beach Shack',
    amount: 7200,
    paidBy: 'user-2',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Food',
    splits: [
      { userId: 'user-1', amount: 2400 },
      { userId: 'user-2', amount: 2400 },
      { userId: 'user-3', amount: 2400 },
    ],
  },
  {
    id: 'exp-2',
    groupId: 'group-1',
    description: 'Scooter Rental',
    amount: 4000,
    paidBy: 'user-1',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Transport',
    splits: [
      { userId: 'user-1', amount: 2000 },
      { userId: 'user-2', amount: 2000 },
    ],
  },
  {
    id: 'exp-3',
    groupId: 'group-2',
    description: 'Electricity Bill',
    amount: 9500,
    paidBy: 'user-4',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Utilities',
    splits: [
      { userId: 'user-1', amount: 4750 },
      { userId: 'user-4', amount: 4750 },
    ],
  },
  {
    id: 'exp-4',
    groupId: 'group-1',
    description: 'Water Sports',
    amount: 8000,
    paidBy: 'user-3',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'Entertainment',
    splits: [
      { userId: 'user-3', amount: 8000 },
    ],
  },
];
