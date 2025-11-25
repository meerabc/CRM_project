import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { WizardData } from "../../pages/ProjectWizardPage";
import { DollarSign, TrendingUp, FileText, Calendar, Plus, Trash2 } from "lucide-react";

interface Step3Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

const DEFAULT_CATEGORIES = [
  "Excavation & Foundation",
  "Structure & Concrete",
  "Masonry & Walls",
  "MEP Systems",
  "Finishes & Interior",
  "External Works",
];

export default function Step3Economics({ data, onChange }: Step3Props) {
  const addCostCategory = () => {
    const newCategory = { category: "", amount: 0 };
    onChange({ costBreakdown: [...data.costBreakdown, newCategory] });
  };

  const updateCategory = (index: number, field: "category" | "amount", value: string | number) => {
    const updated = [...data.costBreakdown];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ costBreakdown: updated });
  };

  const removeCategory = (index: number) => {
    onChange({ costBreakdown: data.costBreakdown.filter((_, i) => i !== index) });
  };

  const totalBreakdown = data.costBreakdown.reduce((sum, item) => sum + item.amount, 0);
  const breakdownPercentage = data.totalBudget > 0 ? (totalBreakdown / data.totalBudget) * 100 : 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <DollarSign className="h-6 w-6 text-secondary" />
          Economics Setup
        </h2>
        <p className="text-muted-foreground">
          Financial planning and cost structure
        </p>
      </div>

      {/* Budget Overview */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-secondary" />
          Budget Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="totalBudget">Total Construction Budget *</Label>
            <Input
              id="totalBudget"
              type="number"
              min="0"
              step="1000"
              value={data.totalBudget || ""}
              onChange={(e) => onChange({ totalBudget: parseFloat(e.target.value) || 0 })}
              placeholder="€"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="marginTarget">Margin Target (%)</Label>
            <Input
              id="marginTarget"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={data.marginTarget || ""}
              onChange={(e) => onChange({ marginTarget: parseFloat(e.target.value) || 0 })}
              placeholder="%"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="financingType">Financing Type *</Label>
            <Select
              value={data.financingType}
              onValueChange={(value) => onChange({ financingType: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="loan">Bank Loan</SelectItem>
                <SelectItem value="equity">Equity</SelectItem>
                <SelectItem value="mixed">Mixed Financing</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <FileText className="h-5 w-5 text-secondary" />
            Construction Cost Breakdown
          </h3>
          <Button onClick={addCostCategory} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {data.costBreakdown.length === 0 && (
          <div className="p-8 border border-dashed border-border rounded-lg text-center">
            <p className="text-muted-foreground mb-4">No cost categories defined yet</p>
            <Button onClick={addCostCategory} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add First Category
            </Button>
          </div>
        )}

        {data.costBreakdown.length > 0 && (
          <div className="space-y-3">
            {data.costBreakdown.map((item, index) => (
              <div key={index} className="flex gap-3 items-start">
                <div className="flex-1">
                  <Input
                    value={item.category}
                    onChange={(e) => updateCategory(index, "category", e.target.value)}
                    placeholder="Category name"
                  />
                </div>
                <div className="w-40">
                  <Input
                    type="number"
                    min="0"
                    step="1000"
                    value={item.amount || ""}
                    onChange={(e) => updateCategory(index, "amount", parseFloat(e.target.value) || 0)}
                    placeholder="€"
                  />
                </div>
                <Button
                  onClick={() => removeCategory(index)}
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <div className="flex justify-between items-center p-3 border-t border-border mt-4 bg-muted/30 rounded-lg">
              <span className="font-medium">Total Breakdown:</span>
              <div className="text-right">
                <span className="font-medium">€{totalBreakdown.toLocaleString()}</span>
                {data.totalBudget > 0 && (
                  <span className={`ml-3 text-sm ${breakdownPercentage > 100 ? 'text-destructive' : 'text-muted-foreground'}`}>
                    ({breakdownPercentage.toFixed(1)}% of budget)
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reporting Configuration */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Calendar className="h-5 w-5 text-secondary" />
          Reporting Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="salFrequency">SAL Frequency *</Label>
            <Select
              value={data.salFrequency}
              onValueChange={(value) => onChange({ salFrequency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="milestone">Milestone-based</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reportingFrequency">Automatic Reporting Frequency *</Label>
            <Select
              value={data.reportingFrequency}
              onValueChange={(value) => onChange({ reportingFrequency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="biweekly">Bi-weekly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
