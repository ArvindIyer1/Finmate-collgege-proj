"use client";

import { useFinmateStore } from "@/hooks/use-finmate-store";
import GroupList from "@/components/groups/group-list";
import RecentExpensesList from "@/components/expenses/recent-expenses-list";
import { Skeleton } from "@/components/ui/skeleton";
import AddExpenseSheet from "@/components/expenses/add-expense-sheet";

export default function Dashboard() {
  const { users, groups, expenses, isInitialized, getUserById } = useFinmateStore();
  const currentUser = users.find(u => u.id === 'user-1');

  if (!isInitialized || !currentUser) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-1/3" />
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-10 w-1/4" />
        <div className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome, {currentUser.name}!
        </h1>
        <AddExpenseSheet />
      </div>

      <GroupList groups={groups} currentUserId="user-1" getUserById={getUserById} />
      <RecentExpensesList expenses={expenses.slice(0, 5)} getUserById={getUserById} />
    </div>
  );
}
