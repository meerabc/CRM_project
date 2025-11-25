import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { 
  TrendingUp, TrendingDown, DollarSign, Plus, 
  Filter, Calendar, ArrowUpRight, ArrowDownRight 
} from "lucide-react";
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AddMovementModal } from "./AddMovementModal";

// Mock data for demonstration
const mockCashflowData = [
  { month: "Jan", inflows: 120000, outflows: 85000, net: 35000 },
  { month: "Feb", inflows: 95000, outflows: 110000, net: -15000 },
  { month: "Mar", inflows: 150000, outflows: 95000, net: 55000 },
  { month: "Apr", inflows: 180000, outflows: 125000, net: 55000 },
  { month: "May", inflows: 145000, outflows: 140000, net: 5000 },
  { month: "Jun", inflows: 200000, outflows: 155000, net: 45000 },
];

const mockMovements = [
  {
    id: "1",
    date: "2024-01-15",
    type: "expense" as const,
    category: "Contractors",
    phase: "Structures",
    supplier: "BuildCo S.r.l.",
    amount: 45000,
    status: "paid" as const,
  },
  {
    id: "2",
    date: "2024-01-20",
    type: "income" as const,
    category: "SAL Payment",
    phase: "Excavation",
    supplier: "Developer Finance",
    amount: 120000,
    status: "confirmed" as const,
  },
  {
    id: "3",
    date: "2024-02-05",
    type: "expense" as const,
    category: "Materials",
    phase: "Structures",
    supplier: "SteelCo Italia",
    amount: 65000,
    status: "paid" as const,
  },
  {
    id: "4",
    date: "2024-02-12",
    type: "expense" as const,
    category: "Permits",
    phase: "General",
    supplier: "Municipality",
    amount: 15000,
    status: "paid" as const,
  },
  {
    id: "5",
    date: "2024-03-01",
    type: "income" as const,
    category: "SAL Payment",
    phase: "Structures",
    supplier: "Developer Finance",
    amount: 150000,
    status: "confirmed" as const,
  },
];

export function ProjectEconomicsTab() {
  const [timeRange, setTimeRange] = useState("6");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock financial data
  const totalBudget = 2500000;
  const actualCosts = 425000;
  const actualRevenues = 795000;
  const projectedMargin = actualRevenues - actualCosts;
  const marginPercentage = ((projectedMargin / totalBudget) * 100).toFixed(1);
  
  const netCashPosition = 185000;
  const projectedEndCash = 520000;
  const roi = 14.8;
  const cashflowVariation = 12.5;
  const negativeMonths = 1;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: "planned" | "confirmed" | "paid") => {
    const variants = {
      planned: { variant: "outline" as const, label: "Planned" },
      confirmed: { variant: "secondary" as const, label: "Confirmed" },
      paid: { variant: "default" as const, label: "Paid" },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredMovements = mockMovements.filter((movement) => {
    if (filterType !== "all" && movement.type !== filterType) return false;
    if (filterStatus !== "all" && movement.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Financial Overview - Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Total Budget</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">
              {formatCurrency(totalBudget)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <p className="text-xs text-muted-foreground">
              Project allocation
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Actual Costs</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">
              {formatCurrency(actualCosts)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>{((actualCosts / totalBudget) * 100).toFixed(1)}% of budget</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Actual Revenues</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">
              {formatCurrency(actualRevenues)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <div className="flex items-center gap-1 text-xs text-primary">
              <TrendingUp className="h-3 w-3" />
              <span>SAL inflows</span>
            </div>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${
          projectedMargin > 0 ? 'border-l-primary' : 'border-l-destructive'
        }`}>
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Projected Margin</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">
              {formatCurrency(projectedMargin)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <div className={`flex items-center gap-1 text-xs ${
              parseFloat(marginPercentage) > 0 ? 'text-primary' : 'text-destructive'
            }`}>
              {parseFloat(marginPercentage) > 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>{marginPercentage}% margin</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cashflow Chart - Agicap style */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Cashflow Overview</CardTitle>
              <CardDescription>Income vs expenses over time</CardDescription>
            </div>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">Last 3 months</SelectItem>
                <SelectItem value="6">Last 6 months</SelectItem>
                <SelectItem value="12">Last 12 months</SelectItem>
                <SelectItem value="all">Full project</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockCashflowData}>
                <defs>
                  <linearGradient id="colorInflows" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOutflows" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  tickFormatter={(value) => `€${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (!active || !payload) return null;
                    return (
                      <div className="rounded-lg border bg-background p-3 shadow-md">
                        <div className="grid gap-2">
                          <div className="flex items-center justify-between gap-8">
                            <span className="text-xs text-muted-foreground">Month</span>
                            <span className="text-xs font-medium">{payload[0]?.payload.month}</span>
                          </div>
                          <div className="flex items-center justify-between gap-8">
                            <div className="flex items-center gap-2">
                              <ArrowUpRight className="h-3 w-3 text-primary" />
                              <span className="text-xs text-muted-foreground">Inflows</span>
                            </div>
                            <span className="text-xs font-medium text-primary">
                              {formatCurrency(payload[0]?.payload.inflows)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-8">
                            <div className="flex items-center gap-2">
                              <ArrowDownRight className="h-3 w-3 text-destructive" />
                              <span className="text-xs text-muted-foreground">Outflows</span>
                            </div>
                            <span className="text-xs font-medium text-destructive">
                              {formatCurrency(payload[1]?.payload.outflows)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-8 pt-2 border-t">
                            <span className="text-xs font-medium">Net</span>
                            <span className={`text-xs font-bold ${
                              payload[2]?.payload.net >= 0 ? 'text-primary' : 'text-destructive'
                            }`}>
                              {formatCurrency(payload[2]?.payload.net)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="inflows" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1}
                  fill="url(#colorInflows)"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="outflows" 
                  stroke="hsl(var(--destructive))" 
                  fillOpacity={1}
                  fill="url(#colorOutflows)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Movements & Financial Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: Movements Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Financial Movements</CardTitle>
                  <CardDescription>Track all income and expenses</CardDescription>
                </div>
                <Button onClick={() => setIsAddModalOpen(true)} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Movement
                </Button>
              </div>
              {/* Filters */}
              <div className="flex gap-3 pt-4">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Phase</TableHead>
                    <TableHead>Supplier/Client</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMovements.map((movement) => (
                    <TableRow key={movement.id}>
                      <TableCell className="text-sm">
                        {formatDate(movement.date)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {movement.type === "income" ? (
                            <ArrowUpRight className="h-4 w-4 text-primary" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4 text-destructive" />
                          )}
                          <span className="text-sm capitalize">{movement.type}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{movement.category}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {movement.phase}
                      </TableCell>
                      <TableCell className="text-sm">{movement.supplier}</TableCell>
                      <TableCell className={`text-right font-medium ${
                        movement.type === "income" ? "text-primary" : "text-destructive"
                      }`}>
                        {movement.type === "income" ? "+" : "-"}
                        {formatCurrency(movement.amount)}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(movement.status)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: Key Financial Metrics */}
        <div className="space-y-4">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Net Cash Position</CardDescription>
              <CardTitle className="text-2xl font-bold">
                {formatCurrency(netCashPosition)}
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-xs text-muted-foreground">Current balance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Projected End Cash</CardDescription>
              <CardTitle className="text-2xl font-bold">
                {formatCurrency(projectedEndCash)}
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-xs text-muted-foreground">At project completion</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Project ROI</CardDescription>
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                {roi}%
                <TrendingUp className="h-5 w-5 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-xs text-muted-foreground">Return on investment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Cashflow Variation</CardDescription>
              <CardTitle className="text-2xl font-bold">
                +{cashflowVariation}%
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-xs text-muted-foreground">Last 90 days</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-destructive">
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Negative Periods</CardDescription>
              <CardTitle className="text-2xl font-bold">
                {negativeMonths}
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-xs text-muted-foreground">Months with deficit</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <AddMovementModal 
        open={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
      />
    </div>
  );
}
