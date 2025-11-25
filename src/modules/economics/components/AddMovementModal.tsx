import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Upload, X } from "lucide-react";
import { format } from "date-fns";

interface Movement {
  id: string;
  name: string;
  type: "income" | "expense";
  amount: number;
  date: Date;
  dueDate?: Date;
  project?: string;
  category: string;
  subcategory?: string;
  source: string;
  status: string;
  vat?: number;
  recurring?: string;
  notes?: string;
  tags?: string[];
  isImported?: boolean;
}

interface AddMovementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movement?: Movement | null;
  onSave: (movement: any) => void;
}

const categoryHierarchy = {
  "Administrative & General": ["Accounting", "Legal", "Notary", "Insurance"],
  "Software & IT Services": ["Licenses", "Hosting", "Cloud Services", "Development"],
  "Consulting & Professional Services": ["Strategy Consultant", "PM/Advisor", "Legal Counsel", "Tax Advisor"],
  "Office & Facilities": ["Rent", "Utilities", "Cleaning", "Maintenance", "Furniture"],
  "Staff & HR Costs": ["Salaries", "Benefits", "Training", "Recruitment"],
  "Sales & Marketing Spend": ["Advertising", "Events", "Branding", "Lead Generation"],
  "Financial Costs": ["Interest", "Bank Fees", "Loan Charges"],
  "Other / Miscellaneous": ["Other"],
};

export default function AddMovementModal({ open, onOpenChange, movement, onSave }: AddMovementModalProps) {
  const isEdit = !!movement;
  const [formData, setFormData] = useState({
    name: movement?.name || "",
    type: movement?.type || "expense",
    associationType: movement?.project ? "project" : "fixedCost",
    project: movement?.project || "",
    category: movement?.category || "",
    subcategory: movement?.subcategory || "",
    amount: movement?.amount || "",
    vat: movement?.vat || "",
    date: movement?.date || new Date(),
    dueDate: movement?.dueDate || undefined,
    recurring: movement?.recurring || "none",
    status: movement?.status || "scheduled",
    notes: movement?.notes || "",
    tags: movement?.tags || [],
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const handleSave = () => {
    onSave({
      id: movement?.id || `mov-${Date.now()}`,
      ...formData,
      isImported: movement?.isImported || false,
    });
    onOpenChange(false);
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Movement" : "New Movement"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Basic Information</h3>
            
            <div className="space-y-2">
              <Label>Movement Name *</Label>
              <Input
                placeholder="e.g., Office rent January 2024"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Type *</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as "income" | "expense" })}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="income" id="income" />
                  <Label htmlFor="income" className="font-normal cursor-pointer">Income</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="expense" id="expense" />
                  <Label htmlFor="expense" className="font-normal cursor-pointer">Expense</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Association */}
          {movement?.isImported && (
            <div className="bg-muted p-3 rounded-lg">
              <Badge variant="secondary">Imported from Project</Badge>
              <p className="text-xs text-muted-foreground mt-2">
                This movement was imported from Construction Management. Some fields may be read-only.
              </p>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Association *</h3>
            
            <RadioGroup
              value={formData.associationType}
              onValueChange={(value) => setFormData({ ...formData, associationType: value })}
              className="space-y-2"
              disabled={movement?.isImported}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="project" id="project" />
                <Label htmlFor="project" className="font-normal cursor-pointer">Link to Project / Cantiere</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fixedCost" id="fixedCost" />
                <Label htmlFor="fixedCost" className="font-normal cursor-pointer">Link to Fixed Cost Category</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="investment" id="investment" />
                <Label htmlFor="investment" className="font-normal cursor-pointer">Investment / Rent</Label>
              </div>
            </RadioGroup>

            {formData.associationType === "project" && (
              <Select value={formData.project} onValueChange={(value) => setFormData({ ...formData, project: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="project-1">Residential Complex Milano</SelectItem>
                  <SelectItem value="project-2">Office Tower Roma</SelectItem>
                  <SelectItem value="project-3">Villa Development Firenze</SelectItem>
                </SelectContent>
              </Select>
            )}

            {formData.associationType === "fixedCost" && (
              <div className="space-y-2">
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value, subcategory: "" })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category..." />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(categoryHierarchy).map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {formData.category && (
                  <Select value={formData.subcategory} onValueChange={(value) => setFormData({ ...formData, subcategory: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subcategory..." />
                    </SelectTrigger>
                    <SelectContent>
                      {categoryHierarchy[formData.category as keyof typeof categoryHierarchy]?.map((subcat) => (
                        <SelectItem key={subcat} value={subcat}>{subcat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            )}

            {formData.associationType === "investment" && (
              <Input placeholder="Investment asset name (UI only)" />
            )}
          </div>

          {/* Financial Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Financial Details</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Amount (€) *</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>VAT / Tax (%)</Label>
                <Input
                  type="number"
                  placeholder="22"
                  value={formData.vat}
                  onChange={(e) => setFormData({ ...formData, vat: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date of Movement *</Label>
                <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(date) => {
                        setFormData({ ...formData, date: date || new Date() });
                        setShowDatePicker(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Due Date (optional)</Label>
                <Popover open={showDueDatePicker} onOpenChange={setShowDueDatePicker}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.dueDate ? format(formData.dueDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.dueDate}
                      onSelect={(date) => {
                        setFormData({ ...formData, dueDate: date });
                        setShowDueDatePicker(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Recurring</Label>
              <Select value={formData.recurring} onValueChange={(value) => setFormData({ ...formData, recurring: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="custom">Custom (UI only)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Optional Meta */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Additional Information</h3>
            
            <div className="space-y-2">
              <Label>Payment Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Document Upload (UI only)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Additional notes..."
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add tag..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag}>Add</Button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {isEdit && (
            <div className="border-t pt-4">
              <h3 className="text-sm font-semibold mb-2">Activity Log (UI only)</h3>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Created on {format(new Date(), "PPP")}</p>
                <p>• Last updated 2 days ago</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>{isEdit ? "Update Movement" : "Create Movement"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
