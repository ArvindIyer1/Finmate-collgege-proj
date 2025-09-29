"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusCircle } from "lucide-react";
import ExpenseForm from "./expense-form";

export default function AddExpenseSheet() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Expense
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-lg w-full overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Add New Expense</SheetTitle>
          <SheetDescription>
            Fill in the details below or scan a receipt to get started.
          </SheetDescription>
        </SheetHeader>
        <ExpenseForm onSubmitted={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
