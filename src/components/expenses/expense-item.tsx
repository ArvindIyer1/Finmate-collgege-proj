import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCurrency } from "@/lib/utils";
import type { Expense, User } from "@/lib/types";

type ExpenseItemProps = {
  expense: Expense;
  paidBy: User | undefined;
};

export default function ExpenseItem({ expense, paidBy }: ExpenseItemProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {paidBy && (
          <Avatar className="h-10 w-10">
            <AvatarImage src={paidBy.avatarUrl} alt={paidBy.name} />
            <AvatarFallback>{paidBy.name.charAt(0)}</AvatarFallback>
          </Avatar>
        )}
        <div className="grid gap-0.5">
          <p className="font-medium text-foreground">{expense.description}</p>
          <p className="text-sm text-muted-foreground">
            {paidBy?.name || 'Unknown'} paid
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold text-foreground">{formatCurrency(expense.amount)}</p>
        <p className="text-sm text-muted-foreground">{new Date(expense.date).toLocaleDateString()}</p>
      </div>
    </div>
  );
}
