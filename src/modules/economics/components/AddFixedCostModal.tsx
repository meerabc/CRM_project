import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Upload } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface FixedCost {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  amount: number;
  frequency: "monthly" | "quarterly" | "annual" | "custom";
  nextPaymentDate: string;
  isActive: boolean;
  source: string;
  startDate?: string;
  endDate?: string;
  notes?: string;
}

interface AddFixedCostModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fixedCost?: FixedCost;
  onSave: (cost: any) => void;
}

const categoryHierarchy = {
  "Administrative & General": ["Accounting", "Legal", "Notary", "Fiscal Advisor", "Insurance"],
  "Software & IT Services": ["SaaS Licenses", "Hosting", "Cloud Services", "CRM & Tools", "Development"],
  "Consulting & Professional Services": [
    "Strategic Consulting",
    "Marketing Consulting",
    "PM/Advisor",
    "Legal Counsel",
    "Tax Advisor",
  ],
  "Office & Facilities": ["Office Rent", "Utilities", "Cleaning", "Maintenance", "Coworking", "Furniture"],
  "Staff & HR Costs": ["Salaries", "External Collaborators", "Recurring Reimbursements", "Benefits", "Training"],
  "Sales & Marketing Spend": ["Advertising", "Performance Marketing", "Events", "Branding", "Lead Generation"],
  "Financial Costs": ["Interest", "Bank Fees", "Loan Charges", "Financial Services"],
  "Other / Miscellaneous": ["Other"],
};

export function AddFixedCostModal({
  open,
  onOpenChange,
  fixedCost,
  onSave,
}: AddFixedCostModalProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [frequency, setFrequency] = useState<"monthly" | "quarterly" | "annual" | "custom">("monthly");
  const [startDate, setStartDate] = useState<Date>();
  const [nextPaymentDate, setNextPaymentDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [isActive, setIsActive] = useState(true);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (fixedCost) {
      setName(fixedCost.name);
      setAmount(fixedCost.amount.toString());
      setCategory(fixedCost.category);
      setSubCategory(fixedCost.subCategory || "");
      setFrequency(fixedCost.frequency);
      setNextPaymentDate(new Date(fixedCost.nextPaymentDate));
      setIsActive(fixedCost.isActive);
      setNotes(fixedCost.notes || "");
      if (fixedCost.startDate) setStartDate(new Date(fixedCost.startDate));
      if (fixedCost.endDate) setEndDate(new Date(fixedCost.endDate));
    } else {
      setName("");
      setAmount("");
      setCategory("");
      setSubCategory("");
      setFrequency("monthly");
      setStartDate(undefined);
      setNextPaymentDate(undefined);
      setEndDate(undefined);
      setIsActive(true);
      setNotes("");
    }
  }, [fixedCost, open]);

  const handleSave = () => {
    if (!name || !amount || !category || !nextPaymentDate) {
      return;
    }

    const costData = {
      name,
      amount: parseFloat(amount),
      category,
      subCategory: subCategory || undefined,
      frequency,
      nextPaymentDate: format(nextPaymentDate, "yyyy-MM-dd"),
      startDate: startDate ? format(startDate, "yyyy-MM-dd") : undefined,
      endDate: endDate ? format(endDate, "yyyy-MM-dd") : undefined,
      isActive,
      notes: notes || undefined,
    };

    onSave(costData);
  };

  const availableSubCategories = category
    ? categoryHierarchy[category as keyof typeof categoryHierarchy] || []
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {fixedCost ? "Edit Fixed Cost" : "New Fixed Cost"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Basic Information</h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Fixed Cost Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Office Rent, Software License..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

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
            </div>
          </div>

          {/* Category Assignment */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Category Assignment</h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={category} onValueChange={(value) => {
                  setCategory(value);
                  setSubCategory("");
                }}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(categoryHierarchy).map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {availableSubCategories.length > 0 && (
                <div className="space-y-2">
                  <Label htmlFor="subCategory">Sub-Category</Label>
                  <Select value={subCategory} onValueChange={setSubCategory}>
                    <SelectTrigger id="subCategory">
                      <SelectValue placeholder="Select a sub-category" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSubCategories.map((subCat) => (
                        <SelectItem key={subCat} value={subCat}>
                          {subCat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>

          {/* Recurrence & Scheduling */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Recurrence & Scheduling</h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="frequency">Frequency *</Label>
                <Select
                  value={frequency}
                  onValueChange={(value: any) => setFrequency(value)}
                >
                  <SelectTrigger id="frequency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !startDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Next Payment *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !nextPaymentDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {nextPaymentDate ? format(nextPaymentDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={nextPaymentDate}
                        onSelect={setNextPaymentDate}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>End Date (Optional)</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !endDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Status</h3>
            <div className="flex items-center justify-between">
              <Label htmlFor="active">Active</Label>
              <Switch
                id="active"
                checked={isActive}
                onCheckedChange={setIsActive}
              />
            </div>
          </div>

          {/* Optional Data */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Optional Information</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Additional notes or comments..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Invoice / Document</Label>
                <Button variant="outline" className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Document (Placeholder)
                </Button>
              </div>
            </div>
          </div>

          {fixedCost && (
            <div className="border-t pt-4">
              <h3 className="font-medium text-sm mb-2">Activity Log</h3>
              <p className="text-xs text-muted-foreground">
                Activity log placeholder - shows edit history
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            {fixedCost ? "Update Fixed Cost" : "Save Fixed Cost"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
