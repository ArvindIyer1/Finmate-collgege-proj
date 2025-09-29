"use client";

import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useFinmateStore } from "@/hooks/use-finmate-store";
import { CATEGORIES, type Category } from "@/lib/types";
import OCRScanner from "./ocr-scanner";
import type { OCRReceiptScanningOutput } from "@/ai/flows/ocr-receipt-scanning";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  description: z.string().min(1, "Description is required."),
  amount: z.coerce.number().min(0.01, "Amount must be greater than 0."),
  date: z.date({ required_error: "A date is required." }),
  groupId: z.string().min(1, "Please select a group."),
  paidBy: z.string().min(1, "Please select who paid."),
  category: z.enum(CATEGORIES),
  splits: z.array(z.object({
      userId: z.string(),
      amount: z.coerce.number().min(0),
    })).min(1, "At least one person must be part of the split.")
    .refine(
      (splits) => splits.reduce((sum, s) => sum + s.amount, 0) > 0,
      { message: "Total split amount must be greater than 0." }
    ),
});

type ExpenseFormValues = z.infer<typeof formSchema>;

type ExpenseFormProps = {
  onSubmitted: () => void;
};

export default function ExpenseForm({ onSubmitted }: ExpenseFormProps) {
  const { users, groups, addExpense, getGroupById } = useFinmateStore();
  const currentUser = users.find(u => u.id === 'user-1');
  const { toast } = useToast();

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      amount: 0,
      date: new Date(),
      groupId: "",
      paidBy: currentUser?.id || "",
      category: "Other",
      splits: [],
    },
  });

  const { fields, replace } = useFieldArray({
    control: form.control,
    name: "splits",
  });
  
  const selectedGroupId = form.watch("groupId");
  const amount = form.watch("amount");

  const handleGroupChange = (groupId: string) => {
    form.setValue("groupId", groupId);
    const group = getGroupById(groupId);
    if (group) {
      const newSplits = group.members.map(memberId => ({
        userId: memberId,
        amount: 0,
      }));
      replace(newSplits);
    }
  };

  const splitEqually = () => {
    const activeSplits = form.getValues("splits").filter(s => s.amount > 0 || fields.some(f => f.userId === s.userId));
    const membersInSplit = fields.filter(field => form.getValues('splits').find(s => s.userId === field.userId));
    if (membersInSplit.length === 0 || amount <= 0) return;

    const splitAmount = parseFloat((amount / membersInSplit.length).toFixed(2));
    const remainder = amount - splitAmount * membersInSplit.length;

    const updatedSplits = fields.map((field, index) => ({
      userId: field.userId,
      amount: index === 0 ? splitAmount + remainder : splitAmount,
    }));
    
    form.setValue("splits", updatedSplits);
  };
  
  const handleOcrComplete = (data: Partial<OCRReceiptScanningOutput>) => {
    if (data.merchant) form.setValue("description", data.merchant, { shouldValidate: true });
    if (data.amount) form.setValue("amount", data.amount, { shouldValidate: true });
    if (data.date) {
        const parsedDate = new Date(data.date);
        if (!isNaN(parsedDate.getTime())) {
            form.setValue("date", parsedDate, { shouldValidate: true });
        }
    }
  };
  
  const onSubmit = (values: ExpenseFormValues) => {
    const totalSplit = values.splits.reduce((sum, s) => sum + s.amount, 0);
    if (Math.abs(totalSplit - values.amount) > 0.01) {
      form.setError("amount", {
        type: "manual",
        message: `The total split amount (${totalSplit.toFixed(2)}) does not match the expense amount (${values.amount.toFixed(2)}).`,
      });
      return;
    }

    addExpense({
      ...values,
      date: values.date.toISOString(),
      splits: values.splits.filter(s => s.amount > 0),
    });
    
    toast({
        title: "Expense Added",
        description: `"${values.description}" has been successfully recorded.`,
    })
    onSubmitted();
  };

  const selectedGroup = getGroupById(selectedGroupId);
  const groupMembers = selectedGroup ? selectedGroup.members.map(id => users.find(u => u.id === id)).filter(Boolean) : [];

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <OCRScanner onScanComplete={handleOcrComplete} />
      <Separator />
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="description">Description</Label>
          <Input id="description" {...form.register("description")} />
          {form.formState.errors.description && <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>}
        </div>
        
        <div>
          <Label htmlFor="amount">Amount</Label>
          <Input id="amount" type="number" step="0.01" {...form.register("amount")} />
          {form.formState.errors.amount && <p className="text-sm text-destructive">{form.formState.errors.amount.message}</p>}
        </div>

        <Controller
          control={form.control}
          name="date"
          render={({ field }) => (
            <div>
              <Label>Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {form.formState.errors.date && <p className="text-sm text-destructive">{form.formState.errors.date.message}</p>}
            </div>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
            <Controller
              control={form.control}
              name="groupId"
              render={({ field }) => (
                <div>
                  <Label>Group</Label>
                  <Select onValueChange={handleGroupChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a group" />
                    </SelectTrigger>
                    <SelectContent>
                      {groups.map(group => <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.groupId && <p className="text-sm text-destructive">{form.formState.errors.groupId.message}</p>}
                </div>
              )}
            />
            <Controller
              control={form.control}
              name="category"
              render={({ field }) => (
                <div>
                  <Label>Category</Label>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              )}
            />
        </div>
      </div>
      
      {selectedGroupId && (
        <div className="space-y-4">
          <Separator/>
          <h3 className="text-lg font-medium">Split Details</h3>
          <div className="space-y-2">
            <Label>Paid by</Label>
             <Controller
              control={form.control}
              name="paidBy"
              render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select who paid" />
                    </SelectTrigger>
                    <SelectContent>
                      {groupMembers.map(member => member && <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label>Split amongst</Label>
                <Button type="button" variant="link" size="sm" onClick={splitEqually} className="p-0 h-auto">Split equally</Button>
            </div>
            <div className="space-y-2 rounded-md border p-4">
              {fields.map((field, index) => {
                const member = users.find(u => u.id === field.userId);
                return (
                  <div key={field.id} className="flex items-center justify-between gap-4">
                    <Label htmlFor={`splits.${index}.amount`}>{member?.name}</Label>
                    <Controller
                      control={form.control}
                      name={`splits.${index}.amount`}
                      render={({ field }) => (
                        <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">$</span>
                            <Input
                            {...field}
                            id={`splits.${index}.amount`}
                            type="number"
                            step="0.01"
                            className="w-24"
                            />
                        </div>
                      )}
                    />
                  </div>
                );
              })}
            </div>
            {form.formState.errors.splits && <p className="text-sm text-destructive">{form.formState.errors.splits.message}</p>}
          </div>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Adding..." : "Add Expense"}
      </Button>
    </form>
  );
}
