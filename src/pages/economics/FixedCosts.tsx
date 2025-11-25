import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  Plus,
  Search,
  MoreVertical,
  Receipt,
  TrendingUp,
  Percent,
  CheckCircle2,
  Edit,
  Copy,
  Trash2,
  Power,
  PowerOff,
} from "lucide-react";
import { AddFixedCostModal } from "@/modules/economics/components/AddFixedCostModal";
import { toast } from "@/hooks/use-toast";

interface FixedCost {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  amount: number;
  frequency: "monthly" | "quarterly" | "annual" | "custom";
  nextPaymentDate: string;
  isActive: boolean;
  source: "fixed_cost" | "manual";
  startDate?: string;
  endDate?: string;
  notes?: string;
}

// Mock data
const mockFixedCosts: FixedCost[] = [
  {
    id: "1",
    name: "Office Rent - Headquarters",
    category: "Office & Facilities",
    subCategory: "Rent",
    amount: 4500,
    frequency: "monthly",
    nextPaymentDate: "2024-12-01",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "2",
    name: "SaaS Licenses - CRM Bundle",
    category: "Software & IT Services",
    subCategory: "SaaS Licenses",
    amount: 890,
    frequency: "monthly",
    nextPaymentDate: "2024-12-05",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "3",
    name: "Legal Retainer",
    category: "Consulting & Professional Services",
    subCategory: "Legal Counsel",
    amount: 3500,
    frequency: "monthly",
    nextPaymentDate: "2024-12-10",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "4",
    name: "Accounting Services",
    category: "Administrative & General",
    subCategory: "Accounting",
    amount: 2800,
    frequency: "monthly",
    nextPaymentDate: "2024-12-15",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "5",
    name: "Utility Bills",
    category: "Office & Facilities",
    subCategory: "Utilities",
    amount: 850,
    frequency: "monthly",
    nextPaymentDate: "2024-12-20",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "6",
    name: "Digital Marketing Platform",
    category: "Sales & Marketing Spend",
    subCategory: "Ads",
    amount: 1200,
    frequency: "monthly",
    nextPaymentDate: "2024-12-01",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "7",
    name: "HR Salaries - Core Team",
    category: "Staff & HR Costs",
    subCategory: "Salaries",
    amount: 28000,
    frequency: "monthly",
    nextPaymentDate: "2024-12-31",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "8",
    name: "Bank Account Fees",
    category: "Financial Costs",
    subCategory: "Bank Fees",
    amount: 150,
    frequency: "monthly",
    nextPaymentDate: "2024-12-01",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "9",
    name: "Business Insurance",
    category: "Administrative & General",
    subCategory: "Insurance",
    amount: 6000,
    frequency: "quarterly",
    nextPaymentDate: "2024-12-31",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "10",
    name: "Cloud Hosting",
    category: "Software & IT Services",
    subCategory: "Hosting",
    amount: 450,
    frequency: "monthly",
    nextPaymentDate: "2024-12-03",
    isActive: true,
    source: "fixed_cost",
  },
  {
    id: "11",
    name: "Cleaning Services",
    category: "Office & Facilities",
    subCategory: "Cleaning",
    amount: 600,
    frequency: "monthly",
    nextPaymentDate: "2024-12-15",
    isActive: false,
    source: "manual",
  },
  {
    id: "12",
    name: "External Consultant - Strategy",
    category: "Consulting & Professional Services",
    subCategory: "Strategic Consulting",
    amount: 5000,
    frequency: "quarterly",
    nextPaymentDate: "2025-01-15",
    isActive: true,
    source: "fixed_cost",
  },
];

// Calculate category totals for pie chart
const calculateCategoryData = (costs: FixedCost[]) => {
  const categoryTotals: { [key: string]: number } = {};
  
  costs.forEach((cost) => {
    if (cost.isActive) {
      const monthlyAmount = 
        cost.frequency === "monthly" ? cost.amount :
        cost.frequency === "quarterly" ? cost.amount / 3 :
        cost.frequency === "annual" ? cost.amount / 12 :
        cost.amount;
      
      categoryTotals[cost.category] = (categoryTotals[cost.category] || 0) + monthlyAmount;
    }
  });
  
  return Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value: Math.round(value),
  }));
};

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--secondary))",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
];

export default function FixedCosts() {
  const [fixedCosts, setFixedCosts] = useState<FixedCost[]>(mockFixedCosts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCost, setEditingCost] = useState<FixedCost | undefined>();
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [frequencyFilter, setFrequencyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Calculate KPIs
  const totalMonthlyFixed = fixedCosts
    .filter((c) => c.isActive)
    .reduce((sum, c) => {
      const monthlyAmount = 
        c.frequency === "monthly" ? c.amount :
        c.frequency === "quarterly" ? c.amount / 3 :
        c.frequency === "annual" ? c.amount / 12 :
        c.amount;
      return sum + monthlyAmount;
    }, 0);

  const totalAnnualFixed = totalMonthlyFixed * 12;
  const activeCosts = fixedCosts.filter((c) => c.isActive).length;

  // Filter costs
  const filteredCosts = fixedCosts.filter((cost) => {
    if (searchQuery && !cost.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (categoryFilter !== "all" && cost.category !== categoryFilter) {
      return false;
    }
    if (frequencyFilter !== "all" && cost.frequency !== frequencyFilter) {
      return false;
    }
    if (statusFilter !== "all") {
      const isActive = statusFilter === "active";
      if (cost.isActive !== isActive) return false;
    }
    return true;
  });

  const categoryData = calculateCategoryData(fixedCosts);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(filteredCosts.map((c) => c.id)));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedRows(newSelected);
  };

  const handleToggleStatus = (id: string) => {
    setFixedCosts(
      fixedCosts.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    toast({
      title: "Status updated",
      description: "Fixed cost status has been updated.",
    });
  };

  const handleEdit = (cost: FixedCost) => {
    setEditingCost(cost);
    setIsModalOpen(true);
  };

  const handleDuplicate = (cost: FixedCost) => {
    const newCost = {
      ...cost,
      id: Date.now().toString(),
      name: `${cost.name} (Copy)`,
    };
    setFixedCosts([...fixedCosts, newCost]);
    toast({
      title: "Fixed cost duplicated",
      description: "The fixed cost has been duplicated successfully.",
    });
  };

  const handleDelete = (id: string) => {
    setFixedCosts(fixedCosts.filter((c) => c.id !== id));
    toast({
      title: "Fixed cost deleted",
      description: "The fixed cost has been deleted successfully.",
    });
  };

  const handleBulkActivate = () => {
    setFixedCosts(
      fixedCosts.map((c) => (selectedRows.has(c.id) ? { ...c, isActive: true } : c))
    );
    setSelectedRows(new Set());
    toast({
      title: "Fixed costs activated",
      description: `${selectedRows.size} fixed cost(s) activated.`,
    });
  };

  const handleBulkDeactivate = () => {
    setFixedCosts(
      fixedCosts.map((c) => (selectedRows.has(c.id) ? { ...c, isActive: false } : c))
    );
    setSelectedRows(new Set());
    toast({
      title: "Fixed costs deactivated",
      description: `${selectedRows.size} fixed cost(s) deactivated.`,
    });
  };

  const handleBulkDelete = () => {
    setFixedCosts(fixedCosts.filter((c) => !selectedRows.has(c.id)));
    setSelectedRows(new Set());
    toast({
      title: "Fixed costs deleted",
      description: `${selectedRows.size} fixed cost(s) deleted successfully.`,
    });
  };

  const handleSaveCost = (cost: any) => {
    if (editingCost) {
      setFixedCosts(
        fixedCosts.map((c) => (c.id === editingCost.id ? { ...c, ...cost } : c))
      );
      toast({
        title: "Fixed cost updated",
        description: "The fixed cost has been updated successfully.",
      });
    } else {
      const newCost: FixedCost = {
        ...cost,
        id: Date.now().toString(),
        source: "fixed_cost" as const,
        isActive: cost.isActive ?? true,
      };
      setFixedCosts([...fixedCosts, newCost]);
      toast({
        title: "Fixed cost created",
        description: "The fixed cost has been created successfully.",
      });
    }
    setIsModalOpen(false);
    setEditingCost(undefined);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-medium">{payload[0].name}</p>
          <p className="text-sm text-muted-foreground">
            €{payload[0].value.toLocaleString()}/month
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fixed Costs & Overheads</h1>
          <p className="text-muted-foreground mt-2">
            Define recurring company expenses and analyze their financial impact over time.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Fixed Cost
        </Button>
      </div>

      {/* Top Summary KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Monthly Fixed Costs</CardTitle>
            <Receipt className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{Math.round(totalMonthlyFixed).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Per month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Annualized Fixed Costs</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{Math.round(totalAnnualFixed).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Per year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">% of Revenue</CardTitle>
            <Percent className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">—%</div>
            <p className="text-xs text-muted-foreground mt-1">Placeholder</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Fixed Costs</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCosts}</div>
            <p className="text-xs text-muted-foreground mt-1">Items active</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium text-sm text-muted-foreground mb-4">Monthly Distribution</h3>
              {categoryData.map((item, index) => {
                const percentage = ((item.value / totalMonthlyFixed) * 100).toFixed(1);
                return (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">€{item.value.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground w-12 text-right">
                        {percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search fixed costs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Administrative & General">Administrative & General</SelectItem>
                <SelectItem value="Software & IT Services">Software & IT Services</SelectItem>
                <SelectItem value="Consulting & Professional Services">Consulting & Professional</SelectItem>
                <SelectItem value="Office & Facilities">Office & Facilities</SelectItem>
                <SelectItem value="Staff & HR Costs">Staff & HR Costs</SelectItem>
                <SelectItem value="Sales & Marketing Spend">Sales & Marketing</SelectItem>
                <SelectItem value="Financial Costs">Financial Costs</SelectItem>
              </SelectContent>
            </Select>

            <Select value={frequencyFilter} onValueChange={setFrequencyFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Frequencies</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedRows.size > 0 && (
        <Card className="bg-secondary/50">
          <CardContent className="py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {selectedRows.size} fixed cost(s) selected
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkActivate}>
                  <Power className="mr-2 h-4 w-4" />
                  Activate
                </Button>
                <Button variant="outline" size="sm" onClick={handleBulkDeactivate}>
                  <PowerOff className="mr-2 h-4 w-4" />
                  Deactivate
                </Button>
                <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Fixed Costs Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredCosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No fixed costs defined</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add your first recurring cost to start forecasting your cashflow.
              </p>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Fixed Cost
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRows.size === filteredCosts.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Next Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCosts.map((cost) => (
                  <TableRow key={cost.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.has(cost.id)}
                        onCheckedChange={(checked) =>
                          handleSelectRow(cost.id, checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell className="font-medium">{cost.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm">{cost.category}</span>
                        {cost.subCategory && (
                          <span className="text-xs text-muted-foreground">
                            → {cost.subCategory}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      €{cost.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{cost.frequency}</Badge>
                    </TableCell>
                    <TableCell>{cost.nextPaymentDate}</TableCell>
                    <TableCell>
                      <Switch
                        checked={cost.isActive}
                        onCheckedChange={() => handleToggleStatus(cost.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <span className="text-sm capitalize">{cost.source.replace("_", " ")}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(cost)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicate(cost)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleStatus(cost.id)}>
                            {cost.isActive ? (
                              <>
                                <PowerOff className="mr-2 h-4 w-4" />
                                Disable
                              </>
                            ) : (
                              <>
                                <Power className="mr-2 h-4 w-4" />
                                Enable
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDelete(cost.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Fixed Cost Modal */}
      <AddFixedCostModal
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open);
          if (!open) setEditingCost(undefined);
        }}
        fixedCost={editingCost}
        onSave={handleSaveCost}
      />
    </div>
  );
}
