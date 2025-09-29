"use client";

import { useState, useEffect, useCallback } from 'react';
import type { User, Group, Expense, Category } from '@/lib/types';
import { initialUsers, initialGroups, initialExpenses } from '@/lib/data';

const STORAGE_KEY = 'finmate-data';

type FinmateState = {
  users: User[];
  groups: Group[];
  expenses: Expense[];
};

const getInitialState = (): FinmateState => {
  if (typeof window === 'undefined') {
    return { users: [], groups: [], expenses: [] };
  }
  
  const savedState = window.localStorage.getItem(STORAGE_KEY);
  if (savedState) {
    try {
      return JSON.parse(savedState);
    } catch (e) {
      console.error("Failed to parse state from localStorage", e);
    }
  }

  // If no saved state, use initial data
  const initialState = {
    users: initialUsers,
    groups: initialGroups,
    expenses: initialExpenses,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  return initialState;
};

export function useFinmateStore() {
  const [state, setState] = useState<FinmateState>({ users: [], groups: [], expenses: [] });
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setState(getInitialState());
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        const serializedState = JSON.stringify(state);
        window.localStorage.setItem(STORAGE_KEY, serializedState);
      } catch (e) {
        console.error("Failed to save state to localStorage", e);
      }
    }
  }, [state, isInitialized]);

  const addExpense = useCallback((expenseData: Omit<Expense, 'id'>) => {
    setState(prevState => {
      const newExpense: Expense = {
        ...expenseData,
        id: `exp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };
      return {
        ...prevState,
        expenses: [newExpense, ...prevState.expenses],
      };
    });
  }, []);

  const getUserById = useCallback((userId: string) => {
    return state.users.find(u => u.id === userId);
  }, [state.users]);
  
  const getGroupById = useCallback((groupId: string) => {
    return state.groups.find(g => g.id === groupId);
  }, [state.groups]);

  const getExpensesByGroupId = useCallback((groupId: string) => {
    return state.expenses.filter(e => e.groupId === groupId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [state.expenses]);

  return {
    ...state,
    isInitialized,
    addExpense,
    getUserById,
    getGroupById,
    getExpensesByGroupId,
  };
}
