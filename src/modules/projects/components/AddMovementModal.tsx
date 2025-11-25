import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface AddMovementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddMovementModal({ open, onOpenChange }: AddMovementModalProps) {
  const [type, setType] = useState<"income" | "expense">("expense");
  const [date, setDate] = useState<Date>();
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [supplier, setSupplier] = useState("");
  const [phase, setPhase] = useState("");
  const [sal, setSal] = useState("");
  const [status, setStatus] = useState("planned");
  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    // Validation
    if (!date || !amount || !category || !supplier || !status) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Mock save - in real app, this would call an API
    toast.success(`Movement added successfully`);
    
    // Reset form
    setType("expense");
    setDate(undefined);
    setAmount("");
    setCategory("");
    setSupplier("");
    setPhase("");
    setSal("");
    setStatus("planned");
    setNotes("");
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Financial Movement</DialogTitle>
          <DialogDescription>
            Record a new income or expense for this project
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Type Toggle */}
          <div className="space-y-2">
            <Label>Type *</Label>
            <div className="flex gap-3">
              <Button
                type="button"
                variant={type === "income" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setType("income")}
              >
                Income
              </Button>
              <Button
                type="button"
                variant={type === "expense" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setType("expense")}
              >
                Expense
              </Button>
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (€) *</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {type === "income" ? (
                  <>
                    <SelectItem value="sal">SAL Payment</SelectItem>
                    <SelectItem value="sales">Unit Sales</SelectItem>
                    <SelectItem value="financing">Financing</SelectItem>
                    <SelectItem value="other-income">Other Income</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="contractors">Contractors</SelectItem>
                    <SelectItem value="materials">Materials</SelectItem>
                    <SelectItem value="permits">Permits & Fees</SelectItem>
                    <SelectItem value="equipment">Equipment</SelectItem>
                    <SelectItem value="labor">Labor</SelectItem>
                    <SelectItem value="professional">Professional Services</SelectItem>
                    <SelectItem value="utilities">Utilities</SelectItem>
                    <SelectItem value="other-expense">Other Expenses</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Supplier/Client */}
          <div className="space-y-2">
            <Label htmlFor="supplier">
              {type === "income" ? "Client" : "Supplier"} *
            </Label>
            <Input
              id="supplier"
              placeholder={type === "income" ? "Client name" : "Supplier name"}
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Linked Phase */}
            <div className="space-y-2">
              <Label htmlFor="phase">Linked Phase</Label>
              <Select value={phase} onValueChange={setPhase}>
                <SelectTrigger>
                  <SelectValue placeholder="Select phase" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excavation">Excavation</SelectItem>
                  <SelectItem value="structures">Structures</SelectItem>
                  <SelectItem value="masonry">Masonry</SelectItem>
                  <SelectItem value="mep">MEP Systems</SelectItem>
                  <SelectItem value="finishes">Finishes</SelectItem>
                  <SelectItem value="external">External Works</SelectItem>
                  <SelectItem value="testing">Testing & Delivery</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Linked SAL (only for income) */}
            {type === "income" && (
              <div className="space-y-2">
                <Label htmlFor="sal">Linked SAL</Label>
                <Select value={sal} onValueChange={setSal}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select SAL" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sal1">SAL 1 - Jan 2024</SelectItem>
                    <SelectItem value="sal2">SAL 2 - Feb 2024</SelectItem>
                    <SelectItem value="sal3">SAL 3 - Mar 2024</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Status */}
            {type === "expense" && (
              <div className="space-y-2">
                <Label htmlFor="status">Status *</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Additional details..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Save Movement
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
