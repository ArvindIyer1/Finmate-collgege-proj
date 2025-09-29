import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import type { Expense, User } from "@/lib/types";
import { ArrowDownRight, ArrowUpRight, Scale } from "lucide-react";

type GroupBalancesProps = {
  expenses: Expense[];
  members: (User | undefined)[];
  users: User[];
};

export default function GroupBalances({ expenses, members, users }: GroupBalancesProps) {
  const balances = useMemo(() => {
    const userBalances: { [key: string]: number } = {};

    members.forEach(member => {
        if(member) userBalances[member.id] = 0;
    });

    expenses.forEach(expense => {
      // Add to the person who paid
      if (userBalances[expense.paidBy] !== undefined) {
        userBalances[expense.paidBy] += expense.amount;
      }

      // Subtract from each person in the split
      expense.splits.forEach(split => {
        if (userBalances[split.userId] !== undefined) {
          userBalances[split.userId] -= split.amount;
        }
      });
    });

    const owes: { user: User; amount: number }[] = [];
    const owed: { user: User; amount: number }[] = [];

    Object.entries(userBalances).forEach(([userId, balance]) => {
      const user = users.find(u => u.id === userId);
      if (!user) return;

      if (balance < -0.01) {
        owes.push({ user, amount: -balance });
      } else if (balance > 0.01) {
        owed.push({ user, amount: balance });
      }
    });

    return { owes, owed };
  }, [expenses, members, users]);

  const hasBalances = balances.owes.length > 0 || balances.owed.length > 0;

  return (
    <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
            <Scale className="text-primary"/>
            Balances
        </h2>
        <Card>
            <CardContent className="pt-6">
            {!hasBalances ? (
                <p className="text-muted-foreground text-center py-4">Everyone is settled up!</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="flex items-center font-medium text-destructive">
                        <ArrowDownRight className="mr-2 h-5 w-5"/>
                        Who Owes
                    </h3>
                    <ul className="space-y-3">
                    {balances.owes.map(({ user, amount }) => (
                        <li key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatarUrl} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{user.name}</span>
                        </div>
                        <span className="font-semibold text-destructive">{formatCurrency(amount)}</span>
                        </li>
                    ))}
                    {balances.owes.length === 0 && <p className="text-sm text-muted-foreground">No one owes money right now.</p>}
                    </ul>
                </div>
                <div className="space-y-4">
                     <h3 className="flex items-center font-medium text-emerald-600">
                        <ArrowUpRight className="mr-2 h-5 w-5"/>
                        Who is Owed
                    </h3>
                    <ul className="space-y-3">
                    {balances.owed.map(({ user, amount }) => (
                        <li key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatarUrl} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{user.name}</span>
                        </div>
                        <span className="font-semibold text-emerald-600">{formatCurrency(amount)}</span>
                        </li>
                    ))}
                    {balances.owed.length === 0 && <p className="text-sm text-muted-foreground">No one is owed money right now.</p>}
                    </ul>
                </div>
                </div>
            )}
            </CardContent>
        </Card>
    </section>
  );
}
