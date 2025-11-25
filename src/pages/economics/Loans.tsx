import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
import {
  Plus,
  Search,
  MoreVertical,
  CreditCard,
  Percent,
  TrendingDown,
  Activity,
  Edit,
  FileText,
  XCircle,
  Info,
} from "lucide-react";
import { AddFinancingModal } from "@/modules/economics/components/AddFinancingModal";
import { toast } from "@/hooks/use-toast";

interface Financing {
  id: string;
  name: string;
  type: "mortgage" | "credit_line" | "bridge_loan" | "partner_loan" | "construction_loan" | "other";
  project?: string;
  principalAmount: number;
  interestRate: number;
  termYears: number;
  monthlyInstallment: number;
  nextDueDate: string;
  outstandingBalance: number;
  status: "active" | "closed" | "suspended";
  bank?: string;
  startDate?: string;
}

// Mock data
const mockFinancingData: Financing[] = [
  {
    id: "1",
    name: "Primary Construction Mortgage",
    type: "mortgage",
    project: "Residenza Milano Centro",
    principalAmount: 2500000,
    interestRate: 3.5,
    termYears: 20,
    monthlyInstallment: 14477,
    nextDueDate: "2024-12-01",
    outstandingBalance: 2350000,
    status: "active",
    bank: "UniCredit",
    startDate: "2023-01-15",
  },
  {
    id: "2",
    name: "Bridge Financing - Phase 1",
    type: "bridge_loan",
    project: "Residenza Milano Centro",
    principalAmount: 500000,
    interestRate: 5.2,
    termYears: 2,
    monthlyInstallment: 21955,
    nextDueDate: "2024-12-05",
    outstandingBalance: 450000,
    status: "active",
    bank: "Intesa Sanpaolo",
    startDate: "2023-06-01",
  },
  {
    id: "3",
    name: "Revolving Credit Line",
    type: "credit_line",
    principalAmount: 1000000,
    interestRate: 4.0,
    termYears: 5,
    monthlyInstallment: 3333,
    nextDueDate: "2024-12-10",
    outstandingBalance: 750000,
    status: "active",
    bank: "BNL",
    startDate: "2022-09-01",
  },
  {
    id: "4",
    name: "Land Acquisition Mortgage",
    type: "mortgage",
    project: "Villa Verde",
    principalAmount: 1800000,
    interestRate: 3.8,
    termYears: 15,
    monthlyInstallment: 13239,
    nextDueDate: "2024-12-15",
    outstandingBalance: 1650000,
    status: "active",
    bank: "Banco BPM",
    startDate: "2022-03-20",
  },
  {
    id: "5",
    name: "Partner Co-Investment Loan",
    type: "partner_loan",
    project: "Villa Verde",
    principalAmount: 800000,
    interestRate: 2.5,
    termYears: 10,
    monthlyInstallment: 7551,
    nextDueDate: "2024-12-20",
    outstandingBalance: 720000,
    status: "active",
    startDate: "2022-07-01",
  },
  {
    id: "6",
    name: "Short-term Working Capital",
    type: "bridge_loan",
    principalAmount: 300000,
    interestRate: 6.0,
    termYears: 1,
    monthlyInstallment: 25811,
    nextDueDate: "2024-12-25",
    outstandingBalance: 180000,
    status: "active",
    bank: "BPER Banca",
    startDate: "2024-03-01",
  },
  {
    id: "7",
    name: "Old Project Financing",
    type: "construction_loan",
    project: "Completed Project",
    principalAmount: 1200000,
    interestRate: 4.5,
    termYears: 3,
    monthlyInstallment: 0,
    nextDueDate: "2023-12-01",
    outstandingBalance: 0,
    status: "closed",
    bank: "Mediobanca",
    startDate: "2020-01-01",
  },
];

// Generate debt service timeline data
const generateDebtServiceData = (financings: Financing[]) => {
  const data = [];
  const today = new Date();
  
  for (let i = 0; i < 24; i++) {
    const date = new Date(today);
    date.setMonth(date.getMonth() + i);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const displayMonth = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    
    const monthData: any = {
      month: displayMonth,
      fullDate: monthKey,
      isToday: i === 0,
      total: 0,
    };
    
    financings.forEach((fin) => {
      if (fin.status === "active") {
        const key = fin.name.substring(0, 20);
        monthData[key] = fin.monthlyInstallment;
        monthData.total += fin.monthlyInstallment;
      }
    });
    
    data.push(monthData);
  }
  
  return data;
};

const FINANCING_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
];

export default function Loans() {
  const [financings, setFinancings] = useState<Financing[]>(mockFinancingData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFinancing, setEditingFinancing] = useState<Financing | undefined>();
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Calculate KPIs
  const activeFinancings = financings.filter((f) => f.status === "active");
  const totalOutstandingDebt = activeFinancings.reduce((sum, f) => sum + f.outstandingBalance, 0);
  const monthlyDebtService = activeFinancings.reduce((sum, f) => sum + f.monthlyInstallment, 0);
  const weightedAvgInterestRate =
    activeFinancings.reduce((sum, f) => sum + (f.interestRate * f.outstandingBalance), 0) /
    (totalOutstandingDebt || 1);

  // Filter financings
  const filteredFinancings = financings.filter((fin) => {
    if (searchQuery && !fin.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (typeFilter !== "all" && fin.type !== typeFilter) {
      return false;
    }
    if (projectFilter !== "all" && fin.project !== projectFilter) {
      return false;
    }
    if (statusFilter !== "all" && fin.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const debtServiceData = generateDebtServiceData(activeFinancings);
  const uniqueProjects = Array.from(new Set(financings.map((f) => f.project).filter(Boolean)));

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(filteredFinancings.map((f) => f.id)));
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

  const handleEdit = (financing: Financing) => {
    setEditingFinancing(financing);
    setIsModalOpen(true);
  };

  const handleMarkAsClosed = (id: string) => {
    setFinancings(
      financings.map((f) => (f.id === id ? { ...f, status: "closed" as const } : f))
    );
    toast({
      title: "Financing closed",
      description: "The financing instrument has been marked as closed.",
    });
  };

  const handleDelete = (id: string) => {
    setFinancings(financings.filter((f) => f.id !== id));
    toast({
      title: "Financing deleted",
      description: "The financing instrument has been deleted.",
    });
  };

  const handleBulkClose = () => {
    setFinancings(
      financings.map((f) =>
        selectedRows.has(f.id) ? { ...f, status: "closed" as const } : f
      )
    );
    setSelectedRows(new Set());
    toast({
      title: "Financings closed",
      description: `${selectedRows.size} financing(s) marked as closed.`,
    });
  };

  const handleBulkDelete = () => {
    setFinancings(financings.filter((f) => !selectedRows.has(f.id)));
    setSelectedRows(new Set());
    toast({
      title: "Financings deleted",
      description: `${selectedRows.size} financing(s) deleted successfully.`,
    });
  };

  const handleSaveFinancing = (financing: any) => {
    if (editingFinancing) {
      setFinancings(
        financings.map((f) => (f.id === editingFinancing.id ? { ...f, ...financing } : f))
      );
      toast({
        title: "Financing updated",
        description: "The financing instrument has been updated.",
      });
    } else {
      const newFinancing: Financing = {
        ...financing,
        id: Date.now().toString(),
        status: "active" as const,
        outstandingBalance: financing.principalAmount,
      };
      setFinancings([...financings, newFinancing]);
      toast({
        title: "Financing created",
        description: "The financing instrument has been created.",
      });
    }
    setIsModalOpen(false);
    setEditingFinancing(undefined);
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      mortgage: "Mortgage",
      credit_line: "Credit Line",
      bridge_loan: "Bridge Loan",
      partner_loan: "Partner Loan",
      construction_loan: "Construction Loan",
      other: "Other",
    };
    return labels[type] || type;
  };

  const getStatusBadgeVariant = (status: string) => {
    return status === "active" ? "default" : status === "closed" ? "secondary" : "outline";
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-4">
          <p className="font-medium mb-2">{data.month}</p>
          <div className="space-y-1 text-sm">
            {payload.map((entry: any, index: number) => (
              <p key={index} className="flex justify-between gap-4">
                <span style={{ color: entry.fill }}>{entry.name}:</span>
                <span className="font-medium">€{entry.value.toLocaleString()}</span>
              </p>
            ))}
            <p className="flex justify-between gap-4 pt-1 border-t">
              <span className="text-muted-foreground">Total:</span>
              <span className="font-medium">€{data.total.toLocaleString()}</span>
            </p>
          </div>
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
          <h1 className="text-3xl font-bold tracking-tight">Loans & Financing</h1>
          <p className="text-muted-foreground mt-2">
            Manage mortgages, credit lines and financing instruments, and visualize their impact on company liquidity.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Financing
        </Button>
      </div>

      {/* Top Summary KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Outstanding Debt</CardTitle>
            <CreditCard className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{Math.round(totalOutstandingDebt).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Active loans</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Monthly Debt Service</CardTitle>
            <TrendingDown className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{Math.round(monthlyDebtService).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Current month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Weighted Avg Interest Rate</CardTitle>
            <Percent className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weightedAvgInterestRate.toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Portfolio average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">DSCR (Global)</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.45</div>
            <p className="text-xs text-muted-foreground mt-1">Debt Service Coverage Ratio</p>
          </CardContent>
        </Card>
      </div>

      {/* Info Banner */}
      <Card className="bg-secondary/20 border-secondary">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-primary mt-0.5" />
            <p className="text-sm">
              All installment schedules automatically feed the Treasury & Cashflow projections.
            </p>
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
                placeholder="Search financing instruments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Financing Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="mortgage">Mortgage</SelectItem>
                <SelectItem value="credit_line">Credit Line</SelectItem>
                <SelectItem value="bridge_loan">Bridge Loan</SelectItem>
                <SelectItem value="partner_loan">Partner Loan</SelectItem>
                <SelectItem value="construction_loan">Construction Loan</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                {uniqueProjects.map((project) => (
                  <SelectItem key={project} value={project!}>
                    {project}
                  </SelectItem>
                ))}
                <SelectItem value="unassigned">Unassigned</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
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
                {selectedRows.size} financing instrument(s) selected
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkClose}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Mark as Closed
                </Button>
                <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Financing Instruments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Financing Instruments</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredFinancings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No financing instruments found</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add your first loan, mortgage or credit line to start forecasting debt service.
              </p>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Financing
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRows.size === filteredFinancings.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Name / Type</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Principal Amount</TableHead>
                  <TableHead>Interest Rate</TableHead>
                  <TableHead>Term</TableHead>
                  <TableHead>Monthly Installment</TableHead>
                  <TableHead>Next Due</TableHead>
                  <TableHead>Outstanding</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFinancings.map((financing) => (
                  <TableRow key={financing.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.has(financing.id)}
                        onCheckedChange={(checked) =>
                          handleSelectRow(financing.id, checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{financing.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {getTypeLabel(financing.type)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{financing.project || "—"}</span>
                    </TableCell>
                    <TableCell className="font-medium">
                      €{financing.principalAmount.toLocaleString()}
                    </TableCell>
                    <TableCell>{financing.interestRate}%</TableCell>
                    <TableCell>{financing.termYears} years</TableCell>
                    <TableCell className="font-medium">
                      €{financing.monthlyInstallment.toLocaleString()}
                    </TableCell>
                    <TableCell>{financing.nextDueDate}</TableCell>
                    <TableCell className="font-medium">
                      €{financing.outstandingBalance.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(financing.status) as any}>
                        {financing.status}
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
                          <DropdownMenuItem onClick={() => handleEdit(financing)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Financing
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            View Schedule
                          </DropdownMenuItem>
                          {financing.status === "active" && (
                            <DropdownMenuItem onClick={() => handleMarkAsClosed(financing.id)}>
                              <XCircle className="mr-2 h-4 w-4" />
                              Mark as Closed
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDelete(financing.id)}
                            className="text-destructive"
                          >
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

      {/* Debt Service Timeline Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Debt Service Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={debtServiceData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  tickFormatter={(value) => `€${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <ReferenceLine
                  x={debtServiceData[0]?.month}
                  stroke="hsl(var(--primary))"
                  strokeDasharray="3 3"
                  label={{ value: "Today", position: "top", fill: "hsl(var(--primary))" }}
                />
                {activeFinancings.map((fin, index) => (
                  <Bar
                    key={fin.id}
                    dataKey={fin.name.substring(0, 20)}
                    stackId="a"
                    fill={FINANCING_COLORS[index % FINANCING_COLORS.length]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: FINANCING_COLORS[0] }} />
              <span className="text-muted-foreground">Active Loans</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-primary" />
              <span className="text-muted-foreground">Today</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Financing Modal */}
      <AddFinancingModal
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open);
          if (!open) setEditingFinancing(undefined);
        }}
        financing={editingFinancing}
        onSave={handleSaveFinancing}
      />
    </div>
  );
}
