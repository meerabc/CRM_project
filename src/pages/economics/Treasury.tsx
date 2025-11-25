import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Calendar,
  Building2,
  ChevronDown,
  ChevronRight,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  ExternalLink,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

// Mock data for cash position chart
const generateCashFlowData = () => {
  const data = [];
  const today = new Date();
  let cashBalance = 450000;

  // Past 60 days
  for (let i = -60; i <= 0; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];
    
    const inflows = Math.random() * 50000 + 10000;
    const outflows = Math.random() * 45000 + 15000;
    cashBalance = cashBalance + inflows - outflows;
    
    data.push({
      date: dateStr,
      displayDate: `${date.getDate()}/${date.getMonth() + 1}`,
      cashOnHand: Math.round(cashBalance),
      inflows: Math.round(inflows),
      outflows: Math.round(outflows),
      netVariation: Math.round(inflows - outflows),
      isProjected: false,
      isToday: i === 0,
    });
  }

  // Future 90 days (projected)
  for (let i = 1; i <= 90; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];
    
    const inflows = Math.random() * 60000 + 15000;
    const outflows = Math.random() * 50000 + 20000;
    cashBalance = cashBalance + inflows - outflows;
    
    data.push({
      date: dateStr,
      displayDate: `${date.getDate()}/${date.getMonth() + 1}`,
      cashOnHand: Math.round(cashBalance),
      inflows: Math.round(inflows),
      outflows: Math.round(outflows),
      netVariation: Math.round(inflows - outflows),
      isProjected: true,
      isToday: false,
    });
  }

  return data;
};

// Mock cashflow periods data
const mockCashflowPeriods = [
  {
    id: "1",
    period: "Week 47 (Nov 18-24)",
    openingCash: 485000,
    incomingMovements: 125000,
    outgoingMovements: 98000,
    closingCash: 512000,
    isProjected: false,
    movements: [
      { name: "Client Payment - Unit 3A", amount: 85000, type: "income", category: "Sales Revenue", project: "Villa Verde", dueDate: "2024-11-20", status: "paid" },
      { name: "Construction Materials", amount: 45000, type: "expense", category: "Direct Costs", project: "Residenza Milano", dueDate: "2024-11-21", status: "paid" },
      { name: "Marketing Campaign", amount: 15000, type: "expense", category: "Marketing", project: "Villa Verde", dueDate: "2024-11-22", status: "paid" },
      { name: "Project Financing", amount: 40000, type: "income", category: "Investment", project: "Residenza Milano", dueDate: "2024-11-23", status: "paid" },
    ],
  },
  {
    id: "2",
    period: "Week 48 (Nov 25-Dec 1)",
    openingCash: 512000,
    incomingMovements: 95000,
    outgoingMovements: 115000,
    closingCash: 492000,
    isProjected: false,
    movements: [
      { name: "Rent Collection - Portfolio", amount: 45000, type: "income", category: "Rental Income", project: null, dueDate: "2024-11-27", status: "paid" },
      { name: "Contractor Payment", amount: 75000, type: "expense", category: "Direct Costs", project: "Residenza Milano", dueDate: "2024-11-28", status: "paid" },
      { name: "Office Rent", amount: 4500, type: "expense", category: "Fixed Costs", project: null, dueDate: "2024-11-29", status: "paid" },
      { name: "Deposit - Unit 5B", amount: 50000, type: "income", category: "Sales Revenue", project: "Villa Verde", dueDate: "2024-11-30", status: "paid" },
    ],
  },
  {
    id: "3",
    period: "Week 49 (Dec 2-8)",
    openingCash: 492000,
    incomingMovements: 180000,
    outgoingMovements: 145000,
    closingCash: 527000,
    isProjected: true,
    movements: [
      { name: "Final Payment - Unit 2C", amount: 150000, type: "income", category: "Sales Revenue", project: "Villa Verde", dueDate: "2024-12-03", status: "scheduled" },
      { name: "Equipment Purchase", amount: 35000, type: "expense", category: "Direct Costs", project: "Residenza Milano", dueDate: "2024-12-04", status: "scheduled" },
      { name: "Professional Services", amount: 12000, type: "expense", category: "Consulting", project: null, dueDate: "2024-12-05", status: "scheduled" },
      { name: "Investment Return", amount: 30000, type: "income", category: "Investment", project: null, dueDate: "2024-12-06", status: "scheduled" },
    ],
  },
  {
    id: "4",
    period: "Week 50 (Dec 9-15)",
    openingCash: 527000,
    incomingMovements: 210000,
    outgoingMovements: 185000,
    closingCash: 552000,
    isProjected: true,
    movements: [
      { name: "Pre-sale Revenue - Phase 2", amount: 200000, type: "income", category: "Sales Revenue", project: "Residenza Milano", dueDate: "2024-12-10", status: "scheduled" },
      { name: "Construction Phase 3", amount: 125000, type: "expense", category: "Direct Costs", project: "Residenza Milano", dueDate: "2024-12-11", status: "scheduled" },
      { name: "HR Salaries", amount: 28000, type: "expense", category: "Fixed Costs", project: null, dueDate: "2024-12-12", status: "scheduled" },
      { name: "Bank Interest", amount: 3200, type: "expense", category: "Financial", project: null, dueDate: "2024-12-13", status: "scheduled" },
      { name: "Marketing ROI", amount: 10000, type: "income", category: "Marketing", project: "Villa Verde", dueDate: "2024-12-14", status: "scheduled" },
    ],
  },
  {
    id: "5",
    period: "Week 51 (Dec 16-22)",
    openingCash: 552000,
    incomingMovements: 95000,
    outgoingMovements: 125000,
    closingCash: 522000,
    isProjected: true,
    movements: [
      { name: "Rental Income - December", amount: 45000, type: "income", category: "Rental Income", project: null, dueDate: "2024-12-18", status: "scheduled" },
      { name: "Year-end Bonuses", amount: 45000, type: "expense", category: "HR", project: null, dueDate: "2024-12-20", status: "scheduled" },
      { name: "Insurance Premium", amount: 18000, type: "expense", category: "Fixed Costs", project: null, dueDate: "2024-12-21", status: "scheduled" },
      { name: "Client Deposit", amount: 50000, type: "income", category: "Sales Revenue", project: "Villa Verde", dueDate: "2024-12-22", status: "scheduled" },
    ],
  },
];

// Mock accounts data
const mockAccounts = [
  { id: "1", name: "Main Bank Account", balance: 385000, upcomingInflows: 285000, upcomingOutflows: 215000 },
  { id: "2", name: "Project Financing Account", balance: 125000, upcomingInflows: 150000, upcomingOutflows: 95000 },
  { id: "3", name: "Operations Account", balance: 42000, upcomingInflows: 25000, upcomingOutflows: 55000 },
];

export default function Treasury() {
  const [dateRange, setDateRange] = useState("30days");
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [chartView, setChartView] = useState("daily");
  const [groupBy, setGroupBy] = useState("week");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPeriods, setExpandedPeriods] = useState<Set<string>>(new Set());
  const [showAccountsPanel, setShowAccountsPanel] = useState(true);

  const cashFlowData = generateCashFlowData();
  const todayIndex = cashFlowData.findIndex((d) => d.isToday);
  
  // Calculate KPIs
  const cashOnHandToday = cashFlowData[todayIndex]?.cashOnHand || 0;
  const projectedCash30Days = cashFlowData[todayIndex + 30]?.cashOnHand || 0;
  const treasuryVariation = projectedCash30Days - cashOnHandToday;
  
  const next30DaysInflows = cashFlowData
    .slice(todayIndex, todayIndex + 30)
    .reduce((sum, d) => sum + (d.isProjected ? d.inflows : 0), 0);
  const next30DaysOutflows = cashFlowData
    .slice(todayIndex, todayIndex + 30)
    .reduce((sum, d) => sum + (d.isProjected ? d.outflows : 0), 0);

  const togglePeriod = (periodId: string) => {
    const newExpanded = new Set(expandedPeriods);
    if (newExpanded.has(periodId)) {
      newExpanded.delete(periodId);
    } else {
      newExpanded.add(periodId);
    }
    setExpandedPeriods(newExpanded);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-4">
          <p className="font-medium mb-2">{data.date}</p>
          <div className="space-y-1 text-sm">
            <p className="flex justify-between gap-4">
              <span className="text-muted-foreground">Cash on Hand:</span>
              <span className="font-medium">€{data.cashOnHand.toLocaleString()}</span>
            </p>
            <p className="flex justify-between gap-4">
              <span className="text-green-600">Inflows:</span>
              <span className="font-medium text-green-600">€{data.inflows.toLocaleString()}</span>
            </p>
            <p className="flex justify-between gap-4">
              <span className="text-red-600">Outflows:</span>
              <span className="font-medium text-red-600">€{data.outflows.toLocaleString()}</span>
            </p>
            <p className="flex justify-between gap-4 pt-1 border-t">
              <span className="text-muted-foreground">Net:</span>
              <span className={`font-medium ${data.netVariation >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                €{data.netVariation.toLocaleString()}
              </span>
            </p>
            {data.isProjected && (
              <Badge variant="secondary" className="mt-2">Projected</Badge>
            )}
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
          <h1 className="text-3xl font-bold tracking-tight">Treasury & Cashflow</h1>
          <p className="text-muted-foreground mt-2">
            Full liquidity overview: cash position, incoming/outgoing flows and treasury forecast.
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedAccount} onValueChange={setSelectedAccount}>
            <SelectTrigger className="w-[180px]">
              <Building2 className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              <SelectItem value="main">Main Bank Account</SelectItem>
              <SelectItem value="project">Project Financing</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cash on Hand</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{cashOnHandToday.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Today's balance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Projected Cash (30d)</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{projectedCash30Days.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">30 days forecast</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Treasury Variation</CardTitle>
            {treasuryVariation >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${treasuryVariation >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {treasuryVariation >= 0 ? '+' : ''}€{treasuryVariation.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Next 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Incoming vs Outgoing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowUpRight className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-muted-foreground">Inflows</span>
                </div>
                <span className="text-sm font-medium text-green-600">€{next30DaysInflows.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowDownRight className="h-4 w-4 text-red-600" />
                  <span className="text-sm text-muted-foreground">Outflows</span>
                </div>
                <span className="text-sm font-medium text-red-600">€{next30DaysOutflows.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Cash Position Over Time</CardTitle>
            <div className="flex gap-2">
              {["daily", "weekly", "monthly"].map((view) => (
                <Button
                  key={view}
                  variant={chartView === view ? "default" : "outline"}
                  size="sm"
                  onClick={() => setChartView(view)}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="displayDate"
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  tickFormatter={(value) => `€${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine
                  x={cashFlowData[todayIndex]?.displayDate}
                  stroke="hsl(var(--primary))"
                  strokeDasharray="3 3"
                  label={{ value: "Today", position: "top", fill: "hsl(var(--primary))" }}
                />
                <Line
                  type="monotone"
                  dataKey="cashOnHand"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6 }}
                  name="Cash on Hand"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">Historical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary opacity-50" />
              <span className="text-muted-foreground">Projected</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          {/* Filter Bar */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search movements..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>

                <Select value={groupBy} onValueChange={setGroupBy}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Week</SelectItem>
                    <SelectItem value="month">Month</SelectItem>
                    <SelectItem value="quarter">Quarter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Cashflow Breakdown Table */}
          <Card>
            <CardHeader>
              <CardTitle>Cashflow Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockCashflowPeriods.map((period) => (
                  <Collapsible key={period.id} open={expandedPeriods.has(period.id)}>
                    <div className="border rounded-lg">
                      <CollapsibleTrigger asChild>
                        <div
                          className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => togglePeriod(period.id)}
                        >
                          <div className="flex items-center gap-3 flex-1">
                            {expandedPeriods.has(period.id) ? (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            )}
                            <div className="flex items-center gap-3 flex-1">
                              <span className="font-medium min-w-[180px]">{period.period}</span>
                              {period.isProjected && (
                                <Badge variant="secondary" className="text-xs">Projected</Badge>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-8 text-sm">
                            <div className="text-right min-w-[100px]">
                              <div className="text-muted-foreground text-xs">Opening</div>
                              <div className="font-medium">€{period.openingCash.toLocaleString()}</div>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-green-600 text-xs">Incoming</div>
                              <div className="font-medium text-green-600">€{period.incomingMovements.toLocaleString()}</div>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-red-600 text-xs">Outgoing</div>
                              <div className="font-medium text-red-600">€{period.outgoingMovements.toLocaleString()}</div>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-muted-foreground text-xs">Net</div>
                              <div className={`font-medium ${(period.incomingMovements - period.outgoingMovements) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {(period.incomingMovements - period.outgoingMovements) >= 0 ? '+' : ''}€{(period.incomingMovements - period.outgoingMovements).toLocaleString()}
                              </div>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-muted-foreground text-xs">Closing</div>
                              <div className="font-medium">€{period.closingCash.toLocaleString()}</div>
                            </div>
                          </div>
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="border-t bg-muted/20">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Movement</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Project</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {period.movements.map((movement, idx) => (
                                <TableRow key={idx}>
                                  <TableCell className="font-medium">{movement.name}</TableCell>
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
                                  <TableCell className="text-sm">{movement.category}</TableCell>
                                  <TableCell className="text-sm">{movement.project || "—"}</TableCell>
                                  <TableCell className="text-sm">{movement.dueDate}</TableCell>
                                  <TableCell>
                                    <Badge
                                      variant={
                                        movement.status === "paid"
                                          ? "default"
                                          : "secondary"
                                      }
                                    >
                                      {movement.status}
                                    </Badge>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accounts Overview Sidebar */}
        {showAccountsPanel && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Accounts Overview</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAccountsPanel(false)}
                  >
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAccounts.map((account) => {
                  const net7Days = account.upcomingInflows - account.upcomingOutflows;
                  return (
                    <Card key={account.id} className="border-muted">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{account.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">Current Balance</p>
                          </div>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-xl font-bold">€{account.balance.toLocaleString()}</div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-green-600">Upcoming Inflows</span>
                            <span className="font-medium text-green-600">€{account.upcomingInflows.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-600">Upcoming Outflows</span>
                            <span className="font-medium text-red-600">€{account.upcomingOutflows.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between pt-1 border-t">
                            <span className="text-muted-foreground">Next 7 Days Net</span>
                            <span className={`font-medium ${net7Days >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {net7Days >= 0 ? '+' : ''}€{net7Days.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
