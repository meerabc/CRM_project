import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import AddMovementModal from "@/modules/economics/components/AddMovementModal";
import {
  Plus,
  Search,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Filter,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Copy,
  Trash2,
  Edit,
  ExternalLink,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Movement {
  id: string;
  name: string;
  type: "income" | "expense";
  amount: number;
  date: string;
  dueDate?: string;
  project?: string;
  category: string;
  subCategory?: string;
  source: "imported" | "manual" | "fixed_cost" | "loan" | "rent";
  status: "paid" | "scheduled" | "overdue" | "unpaid";
  isImported?: boolean;
  tags?: string[];
}

// Mock data
const initialMovements: Movement[] = [
  {
    id: "1",
    name: "Project Financing Round A",
    type: "income",
    amount: 500000,
    date: "2024-01-15",
    project: "Residenza Milano Centro",
    category: "Investment",
    source: "imported",
    status: "paid",
    isImported: true,
  },
  {
    id: "2",
    name: "Construction Materials - Phase 1",
    type: "expense",
    amount: 125000,
    date: "2024-01-20",
    dueDate: "2024-02-01",
    project: "Residenza Milano Centro",
    category: "Direct Costs",
    subCategory: "Materials",
    source: "imported",
    status: "paid",
    isImported: true,
  },
  {
    id: "3",
    name: "Office Rent - January",
    type: "expense",
    amount: 4500,
    date: "2024-01-01",
    dueDate: "2024-01-05",
    category: "Office & Facilities",
    subCategory: "Rent",
    source: "fixed_cost",
    status: "paid",
  },
  {
    id: "4",
    name: "Software Licenses - Annual",
    type: "expense",
    amount: 8900,
    date: "2024-01-10",
    category: "Software & IT Services",
    subCategory: "Licenses",
    source: "fixed_cost",
    status: "paid",
  },
  {
    id: "5",
    name: "Legal Consulting - Q1",
    type: "expense",
    amount: 12000,
    date: "2024-01-25",
    dueDate: "2024-02-10",
    category: "Consulting & Professional Services",
    subCategory: "Legal",
    source: "manual",
    status: "scheduled",
  },
  {
    id: "6",
    name: "Unit Pre-Sales Revenue",
    type: "income",
    amount: 850000,
    date: "2024-01-18",
    project: "Villa Verde",
    category: "Sales Revenue",
    source: "imported",
    status: "paid",
    isImported: true,
  },
  {
    id: "7",
    name: "Marketing Campaign - Digital Ads",
    type: "expense",
    amount: 15000,
    date: "2024-01-12",
    project: "Villa Verde",
    category: "Sales & Marketing Spend",
    subCategory: "Digital Marketing",
    source: "manual",
    status: "paid",
  },
  {
    id: "8",
    name: "Bank Loan Interest - January",
    type: "expense",
    amount: 3200,
    date: "2024-01-31",
    category: "Financial Costs",
    subCategory: "Interest Payments",
    source: "loan",
    status: "scheduled",
  },
  {
    id: "9",
    name: "Accounting Services",
    type: "expense",
    amount: 2800,
    date: "2024-01-15",
    dueDate: "2024-01-20",
    category: "Administrative & General",
    subCategory: "Accounting",
    source: "fixed_cost",
    status: "overdue",
  },
  {
    id: "10",
    name: "Contractor Payment - Foundation",
    type: "expense",
    amount: 95000,
    date: "2024-01-22",
    project: "Residenza Milano Centro",
    category: "Direct Costs",
    subCategory: "Labor",
    source: "imported",
    status: "paid",
    isImported: true,
  },
  {
    id: "11",
    name: "Sales Commissions - Q1",
    type: "expense",
    amount: 42500,
    date: "2024-01-30",
    project: "Villa Verde",
    category: "Sales & Marketing Spend",
    subCategory: "Commissions",
    source: "manual",
    status: "unpaid",
  },
  {
    id: "12",
    name: "Property Investment - New Land",
    type: "expense",
    amount: 750000,
    date: "2024-01-05",
    category: "Investment",
    source: "rent",
    status: "paid",
  },
  {
    id: "13",
    name: "HR Salaries - January",
    type: "expense",
    amount: 28000,
    date: "2024-01-31",
    category: "Staff & HR Costs",
    subCategory: "Salaries",
    source: "fixed_cost",
    status: "scheduled",
  },
  {
    id: "14",
    name: "Utility Bills - Headquarters",
    type: "expense",
    amount: 1850,
    date: "2024-01-20",
    category: "Office & Facilities",
    subCategory: "Utilities",
    source: "fixed_cost",
    status: "paid",
  },
  {
    id: "15",
    name: "Deposit Received - Unit 3A",
    type: "income",
    amount: 85000,
    date: "2024-01-28",
    project: "Villa Verde",
    category: "Sales Revenue",
    source: "imported",
    status: "paid",
    isImported: true,
  },
];

export default function MovementsHub() {
  const [movements, setMovements] = useState<Movement[]>(initialMovements);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovement, setEditingMovement] = useState<any>(undefined);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [groupBy, setGroupBy] = useState("date");

  // Calculate totals
  const totalIncome = movements
    .filter((m) => m.type === "income" && m.status === "paid")
    .reduce((sum, m) => sum + m.amount, 0);
  const totalExpenses = movements
    .filter((m) => m.type === "expense" && m.status === "paid")
    .reduce((sum, m) => sum + m.amount, 0);
  const netBalance = totalIncome - totalExpenses;

  // Filter movements
  const filteredMovements = movements.filter((movement) => {
    if (searchQuery && !movement.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (typeFilter !== "all" && movement.type !== typeFilter) {
      return false;
    }
    if (statusFilter !== "all" && movement.status !== statusFilter) {
      return false;
    }
    if (sourceFilter !== "all" && movement.source !== sourceFilter) {
      return false;
    }
    return true;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(filteredMovements.map((m) => m.id)));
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

  const handleEdit = (movement: Movement) => {
    // Convert string dates to Date objects for the modal
    const movementForModal = {
      ...movement,
      date: new Date(movement.date),
      dueDate: movement.dueDate ? new Date(movement.dueDate) : undefined,
    } as any;
    setEditingMovement(movementForModal);
    setIsModalOpen(true);
  };

  const handleDuplicate = (movement: Movement) => {
    const newMovement = {
      ...movement,
      id: Date.now().toString(),
      name: `${movement.name} (Copy)`,
      isImported: false,
    };
    setMovements([...movements, newMovement]);
    toast({
      title: "Movement duplicated",
      description: "The movement has been duplicated successfully.",
    });
  };

  const handleToggleStatus = (movement: Movement) => {
    const newStatus = movement.status === "paid" ? "unpaid" : "paid";
    setMovements(
      movements.map((m) =>
        m.id === movement.id ? { ...m, status: newStatus } : m
      )
    );
    toast({
      title: "Status updated",
      description: `Movement marked as ${newStatus}.`,
    });
  };

  const handleDelete = (id: string) => {
    const movement = movements.find((m) => m.id === id);
    if (movement?.isImported) {
      toast({
        title: "Cannot delete",
        description: "Imported movements cannot be deleted here.",
        variant: "destructive",
      });
      return;
    }
    setMovements(movements.filter((m) => m.id !== id));
    toast({
      title: "Movement deleted",
      description: "The movement has been deleted successfully.",
    });
  };

  const handleBulkMarkAsPaid = () => {
    setMovements(
      movements.map((m) =>
        selectedRows.has(m.id) ? { ...m, status: "paid" as const } : m
      )
    );
    setSelectedRows(new Set());
    toast({
      title: "Movements updated",
      description: `${selectedRows.size} movement(s) marked as paid.`,
    });
  };

  const handleBulkDelete = () => {
    const canDelete = Array.from(selectedRows).every(
      (id) => !movements.find((m) => m.id === id)?.isImported
    );
    if (!canDelete) {
      toast({
        title: "Cannot delete",
        description: "Some selected movements are imported and cannot be deleted.",
        variant: "destructive",
      });
      return;
    }
    setMovements(movements.filter((m) => !selectedRows.has(m.id)));
    setSelectedRows(new Set());
    toast({
      title: "Movements deleted",
      description: `${selectedRows.size} movement(s) deleted successfully.`,
    });
  };

  const handleSaveMovement = (movement: any) => {
    // Convert Date objects back to strings for our state
    const movementData = {
      ...movement,
      date: movement.date instanceof Date ? movement.date.toISOString().split('T')[0] : movement.date,
      dueDate: movement.dueDate instanceof Date ? movement.dueDate.toISOString().split('T')[0] : movement.dueDate,
    };

    if (editingMovement) {
      setMovements(
        movements.map((m) => (m.id === editingMovement.id ? { ...m, ...movementData } : m))
      );
      toast({
        title: "Movement updated",
        description: "The movement has been updated successfully.",
      });
    } else {
      const newMovement: Movement = {
        ...movementData,
        id: Date.now().toString(),
        source: "manual" as const,
        status: "unpaid" as const,
      };
      setMovements([...movements, newMovement]);
      toast({
        title: "Movement created",
        description: "The movement has been created successfully.",
      });
    }
    setIsModalOpen(false);
    setEditingMovement(undefined);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: "default",
      scheduled: "secondary",
      overdue: "destructive",
      unpaid: "outline",
    };
    return variants[status as keyof typeof variants] || "outline";
  };

  const getSourceLabel = (source: string) => {
    const labels = {
      imported: "Imported from Project",
      manual: "Manual Entry",
      fixed_cost: "Fixed Cost",
      loan: "Loan / Financing",
      rent: "Investment / Rent",
    };
    return labels[source as keyof typeof labels] || source;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Movements Hub</h1>
          <p className="text-muted-foreground mt-2">
            Unified view of all financial movements across projects, fixed costs, investments and operations.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Movement
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              €{totalIncome.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              +12.5% vs last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              €{totalExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              +8.3% vs last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              €{netBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Current period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[250px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search movements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[180px]">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="lastmonth">Last Month</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="imported">Imported</SelectItem>
                  <SelectItem value="manual">Manual Entry</SelectItem>
                  <SelectItem value="fixed_cost">Fixed Cost</SelectItem>
                  <SelectItem value="loan">Loan</SelectItem>
                  <SelectItem value="rent">Investment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Group by:</span>
              <div className="flex gap-2">
                {["date", "project", "category"].map((option) => (
                  <Button
                    key={option}
                    variant={groupBy === option ? "default" : "outline"}
                    size="sm"
                    onClick={() => setGroupBy(option)}
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedRows.size > 0 && (
        <Card className="bg-secondary/50">
          <CardContent className="py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {selectedRows.size} movement(s) selected
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkMarkAsPaid}>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Mark as Paid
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

      {/* Movements Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredMovements.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <DollarSign className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No financial movements available</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add your first movement or import project economics automatically.
              </p>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                New Movement
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRows.size === filteredMovements.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Movement Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMovements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.has(movement.id)}
                        onCheckedChange={(checked) =>
                          handleSelectRow(movement.id, checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {movement.name}
                      {movement.isImported && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          Imported
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={movement.type === "income" ? "default" : "outline"}
                        className={
                          movement.type === "income"
                            ? "bg-green-600 text-white"
                            : "bg-red-600 text-white border-red-600"
                        }
                      >
                        {movement.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      €{movement.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{movement.date}</TableCell>
                    <TableCell>
                      {movement.dueDate ? movement.dueDate : "—"}
                    </TableCell>
                    <TableCell>{movement.project || "—"}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm">{movement.category}</span>
                        {movement.subCategory && (
                          <span className="text-xs text-muted-foreground">
                            → {movement.subCategory}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{getSourceLabel(movement.source)}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadge(movement.status) as any}>
                        {movement.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(movement)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Movement
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicate(movement)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleStatus(movement)}>
                            {movement.status === "paid" ? (
                              <>
                                <XCircle className="mr-2 h-4 w-4" />
                                Mark as Unpaid
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Mark as Paid
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {movement.project && (
                            <DropdownMenuItem>
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View Linked Project
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() => handleDelete(movement.id)}
                            disabled={movement.isImported}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Movement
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

      {/* Add/Edit Movement Modal */}
      <AddMovementModal
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open);
          if (!open) setEditingMovement(undefined);
        }}
        movement={editingMovement}
        onSave={handleSaveMovement}
      />
    </div>
  );
}
