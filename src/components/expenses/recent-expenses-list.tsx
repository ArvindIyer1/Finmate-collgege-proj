import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ExpenseItem from "@/components/expenses/expense-item";
import { Receipt } from "lucide-react";
import type { Expense, User } from "@/lib/types";

type RecentExpensesListProps = {
  expenses: Expense[];
  getUserById: (id: string) => User | undefined;
};

export default function RecentExpensesList({ expenses, getUserById }: RecentExpensesListProps) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
        <Receipt className="text-primary" />
        Recent Expenses
      </h2>
      <Card>
        <CardContent className="pt-6">
          {expenses.length > 0 ? (
            <ul className="space-y-4">
              {expenses.map((expense) => (
                <li key={expense.id}>
                  <ExpenseItem expense={expense} paidBy={getUserById(expense.paidBy)} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No expenses recorded yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
