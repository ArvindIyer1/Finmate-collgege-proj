"use client";

import { useFinmateStore } from "@/hooks/use-finmate-store";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import ExpenseItem from "@/components/expenses/expense-item";
import GroupBalances from "@/components/groups/group-balances";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import AddExpenseSheet from "@/components/expenses/add-expense-sheet";

type GroupDetailsPageProps = {
  groupId: string;
};

export default function GroupDetailsPage({ groupId }: GroupDetailsPageProps) {
  const {
    getGroupById,
    getUserById,
    getExpensesByGroupId,
    isInitialized,
    users,
  } = useFinmateStore();

  const group = getGroupById(groupId);
  const expenses = getExpensesByGroupId(groupId);

  if (!isInitialized) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-8 w-1/4" />
        <div className="flex gap-2">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
        </div>
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!group) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Group not found</h1>
        <p>The group you are looking for does not exist.</p>
      </div>
    );
  }

  const members = group.members.map(getUserById).filter(Boolean);

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{group.name}</h1>
            <div className="flex gap-2">
                <Button variant="outline" disabled>
                    <Share2 className="mr-2 h-4 w-4"/>
                    Share
                </Button>
                <AddExpenseSheet/>
            </div>
        </div>

        <div className="flex -space-x-2 overflow-hidden">
          {members.map(
            (member) =>
              member && (
                <Avatar key={member.id} className="h-10 w-10 border-2 border-background">
                  <AvatarImage src={member.avatarUrl} alt={member.name} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )
          )}
        </div>
      </div>

      <GroupBalances expenses={expenses} members={members} users={users} />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Expenses</h2>
        <Card>
          <CardContent className="pt-6">
            {expenses.length > 0 ? (
              <ul className="space-y-6">
                {expenses.map((expense) => (
                  <li key={expense.id}>
                    <ExpenseItem
                      expense={expense}
                      paidBy={getUserById(expense.paidBy)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No expenses in this group yet.
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
