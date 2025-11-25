import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronDown, 
  ChevronRight, 
  TrendingUp, 
  TrendingDown, 
  Download,
  ArrowUpDown
} from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

// Mock data
const mockPLData = {
  totalRevenue: 2450000,
  directCosts: 1680000,
  grossMargin: 770000,
  fixedCosts: 185000,
  ebitda: 585000,
  portfolioMargin: 31.4
};

const mockProjects = [
  { 
    id: "1", 
    name: "Residenza Milano Centro", 
    revenue: 850000, 
    directCosts: 580000, 
    grossMargin: 270000,
    marginPercent: 31.8,
    allocatedFixed: 65000,
    ebitda: 205000,
    stage: "Construction"
  },
  { 
    id: "2", 
    name: "Torre Bicocca", 
    revenue: 1200000, 
    directCosts: 840000, 
    grossMargin: 360000,
    marginPercent: 30.0,
    allocatedFixed: 85000,
    ebitda: 275000,
    stage: "Construction"
  },
  { 
    id: "3", 
    name: "Villa Monza", 
    revenue: 400000, 
    directCosts: 260000, 
    grossMargin: 140000,
    marginPercent: 35.0,
    allocatedFixed: 35000,
    ebitda: 105000,
    stage: "Completed"
  }
];

const mockRevenueVsCosts = [
  { name: "Residenza Milano", revenue: 850000, costs: 580000 },
  { name: "Torre Bicocca", revenue: 1200000, costs: 840000 },
  { name: "Villa Monza", revenue: 400000, costs: 260000 }
];

const mockEbitdaByProject = [
  { name: "Residenza Milano", ebitda: 205000 },
  { name: "Torre Bicocca", ebitda: 275000 },
  { name: "Villa Monza", ebitda: 105000 }
];

const mockMarginDistribution = [
  { name: "Residenza Milano", margin: 31.8 },
  { name: "Torre Bicocca", margin: 30.0 },
  { name: "Villa Monza", margin: 35.0 }
];

const mockCumulativeData = [
  { month: "Jan", revenue: 120000, costs: 85000, margin: 35000 },
  { month: "Feb", revenue: 245000, costs: 175000, margin: 70000 },
  { month: "Mar", revenue: 380000, costs: 270000, margin: 110000 },
  { month: "Apr", revenue: 530000, costs: 375000, margin: 155000 },
  { month: "May", revenue: 695000, costs: 490000, margin: 205000 },
  { month: "Jun", revenue: 850000, costs: 580000, margin: 270000 }
];

interface PLItem {
  id: string;
  label: string;
  value?: number;
  children?: PLItem[];
  level: number;
  isBold?: boolean;
  isTotal?: boolean;
}

const plStructure: PLItem[] = [
  {
    id: "revenues",
    label: "1. Revenues",
    level: 0,
    isBold: true,
    children: [
      {
        id: "project-revenues",
        label: "A) Project Revenues (SPV)",
        level: 1,
        children: [
          { id: "p1", label: "Residenza Milano Centro", value: 850000, level: 2 },
          { id: "p2", label: "Torre Bicocca", value: 1200000, level: 2 },
          { id: "p3", label: "Villa Monza", value: 400000, level: 2 }
        ]
      },
      {
        id: "recurring-revenues",
        label: "B) Recurring Revenues",
        value: 0,
        level: 1
      },
      {
        id: "total-revenues",
        label: "Total Revenues",
        value: 2450000,
        level: 1,
        isBold: true,
        isTotal: true
      }
    ]
  },
  {
    id: "direct-costs",
    label: "2. Direct Costs (Project-Level)",
    level: 0,
    isBold: true,
    children: [
      { id: "capex", label: "A) Construction Costs (CapEx)", value: 1280000, level: 1 },
      { id: "opex", label: "B) Operating Costs (OpEx)", value: 245000, level: 1 },
      { id: "variants", label: "C) Variants & Change Orders", value: 85000, level: 1 },
      { id: "prof-fees", label: "D) Project-specific Professional Fees", value: 70000, level: 1 },
      {
        id: "total-direct",
        label: "Total Direct Project Costs",
        value: 1680000,
        level: 1,
        isBold: true,
        isTotal: true
      }
    ]
  },
  {
    id: "gross-margin",
    label: "3. Gross Margin",
    value: 770000,
    level: 0,
    isBold: true,
    isTotal: true
  },
  {
    id: "fixed-costs",
    label: "4. Fixed Costs / Overheads",
    level: 0,
    isBold: true,
    children: [
      { id: "admin", label: "Administrative & General", value: 45000, level: 1 },
      { id: "software", label: "Software & IT Services", value: 18000, level: 1 },
      { id: "consulting", label: "Consulting & Professional Services", value: 32000, level: 1 },
      { id: "office", label: "Office & Facilities", value: 25000, level: 1 },
      { id: "staff", label: "Staff & HR costs", value: 42000, level: 1 },
      { id: "marketing-overhead", label: "Marketing & Sales overheads", value: 15000, level: 1 },
      { id: "financial", label: "Financial costs", value: 6000, level: 1 },
      { id: "other", label: "Other & Miscellaneous", value: 2000, level: 1 },
      {
        id: "total-fixed",
        label: "Total Fixed Costs",
        value: 185000,
        level: 1,
        isBold: true,
        isTotal: true
      }
    ]
  },
  {
    id: "ebitda",
    label: "5. Managerial EBITDA",
    value: 585000,
    level: 0,
    isBold: true,
    isTotal: true
  },
  {
    id: "other-items",
    label: "6. Other Items",
    level: 0,
    isBold: true,
    children: [
      { id: "interest", label: "Loan Interest", value: -12000, level: 1 },
      { id: "taxes", label: "Taxes", value: -45000, level: 1 },
      {
        id: "net-income",
        label: "Net Income",
        value: 528000,
        level: 1,
        isBold: true,
        isTotal: true
      }
    ]
  }
];

export default function ManagementControl() {
  const [period, setPeriod] = useState<"monthly" | "quarterly" | "yearly">("monthly");
  const [selectedDate, setSelectedDate] = useState("June 2024");
  const [allocationModel, setAllocationModel] = useState("no-allocation");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["revenues", "direct-costs", "fixed-costs"]));
  const [selectedProject, setSelectedProject] = useState<typeof mockProjects[0] | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

  const formatCurrency = (value: number) => {
    const formatted = new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
    return formatted.replace("€", "€ ");
  };

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  const renderPLItem = (item: PLItem): JSX.Element => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedSections.has(item.id);
    const indent = item.level * 24;

    return (
      <div key={item.id}>
        <div 
          className={`flex items-center justify-between py-2.5 px-4 hover:bg-muted/30 transition-colors ${
            item.isTotal ? "bg-muted/50 border-t border-b" : ""
          }`}
          style={{ paddingLeft: `${indent + 16}px` }}
        >
          <div className="flex items-center gap-2">
            {hasChildren && (
              <Button
                variant="ghost"
                size="icon"
                className="h-5 w-5"
                onClick={() => toggleSection(item.id)}
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            )}
            {!hasChildren && <div className="w-5" />}
            <span className={item.isBold ? "font-semibold" : ""}>{item.label}</span>
          </div>
          {item.value !== undefined && (
            <span className={`${item.isBold ? "font-semibold" : ""} ${item.value < 0 ? "text-red-600" : ""}`}>
              {formatCurrency(item.value)}
            </span>
          )}
        </div>
        {hasChildren && isExpanded && item.children!.map(child => renderPLItem(child))}
        
        {item.id === "fixed-costs" && isExpanded && (
          <div className="py-3 px-4 bg-accent/20" style={{ paddingLeft: `${(item.level + 1) * 24 + 16}px` }}>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">Allocation to SPV:</span>
              <Select value={allocationModel} onValueChange={setAllocationModel}>
                <SelectTrigger className="w-[200px] h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no-allocation">No Allocation</SelectItem>
                  <SelectItem value="even-split">Even Split</SelectItem>
                  <SelectItem value="by-revenue">Weighted by Revenue</SelectItem>
                  <SelectItem value="by-capex">Weighted by CapEx</SelectItem>
                  <SelectItem value="by-units">Weighted by Units</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>
    );
  };

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedProjects = [...mockProjects].sort((a, b) => {
    if (!sortConfig) return 0;
    const aValue = a[sortConfig.key as keyof typeof a];
    const bValue = b[sortConfig.key as keyof typeof b];
    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const toggleRowSelection = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === mockProjects.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(mockProjects.map(p => p.id)));
    }
  };

  const getStageBadge = (stage: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      Design: "outline",
      Construction: "default",
      Completed: "secondary"
    };
    return <Badge variant={variants[stage] || "outline"}>{stage}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Management Control & P&L View</h1>
          <p className="text-muted-foreground mt-2">
            Managerial income statement for period analysis, portfolio view and project-level drill-down.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={period} onValueChange={(v) => setPeriod(v as any)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="June 2024">June 2024</SelectItem>
              <SelectItem value="May 2024">May 2024</SelectItem>
              <SelectItem value="Q2 2024">Q2 2024</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockPLData.totalRevenue)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Direct Project Costs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockPLData.directCosts)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Gross Margin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockPLData.grossMargin)}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {((mockPLData.grossMargin / mockPLData.totalRevenue) * 100).toFixed(1)}%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Fixed Costs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockPLData.fixedCosts)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Managerial EBITDA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{formatCurrency(mockPLData.ebitda)}</div>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Portfolio Margin %
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPLData.portfolioMargin}%</div>
          </CardContent>
        </Card>
      </div>

      {/* P&L Structure */}
      <Card>
        <CardHeader>
          <CardTitle>Managerial P&L (Selected Period)</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {plStructure.map(item => renderPLItem(item))}
          </div>
        </CardContent>
      </Card>

      {/* Project-Level P&L Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Project-Level P&L Comparison</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={selectedRows.size === mockProjects.length}
                      onCheckedChange={toggleAllRows}
                    />
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" onClick={() => handleSort("name")}>
                      Project Name
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("revenue")}>
                      Revenue
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("directCosts")}>
                      Direct Costs
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("grossMargin")}>
                      Gross Margin (€)
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("marginPercent")}>
                      Gross Margin (%)
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">Allocated Fixed Costs</TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("ebitda")}>
                      EBITDA per Project
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Stage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedProjects.map((project) => (
                  <TableRow
                    key={project.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedProject(project)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedRows.has(project.id)}
                        onCheckedChange={() => toggleRowSelection(project.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{project.name}</TableCell>
                    <TableCell className="text-right">{formatCurrency(project.revenue)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(project.directCosts)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(project.grossMargin)}</TableCell>
                    <TableCell className="text-right">{project.marginPercent}%</TableCell>
                    <TableCell className="text-right">{formatCurrency(project.allocatedFixed)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatCurrency(project.ebitda)}</TableCell>
                    <TableCell>{getStageBadge(project.stage)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Direct Costs (Portfolio)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockRevenueVsCosts}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" name="Revenue" />
                <Bar dataKey="costs" fill="hsl(var(--secondary))" name="Direct Costs" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>EBITDA by Project</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockEbitdaByProject} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="name" type="category" width={150} className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Bar dataKey="ebitda" name="EBITDA">
                  {mockEbitdaByProject.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Margin % Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockMarginDistribution}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
                formatter={(value: number) => `${value}%`}
              />
              <Bar dataKey="margin" name="Margin %">
                {mockMarginDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Side Panel */}
      <Sheet open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
          {selectedProject && (
            <>
              <SheetHeader>
                <SheetTitle>Project P&L Detail</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Summary */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">{selectedProject.name}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Revenue</span>
                      <span className="font-medium">{formatCurrency(selectedProject.revenue)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Direct Costs</span>
                      <span className="font-medium">{formatCurrency(selectedProject.directCosts)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Gross Margin</span>
                      <span className="font-semibold">{formatCurrency(selectedProject.grossMargin)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Allocated Fixed Costs</span>
                      <span className="font-medium">{formatCurrency(selectedProject.allocatedFixed)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b bg-muted/30">
                      <span className="font-semibold">EBITDA</span>
                      <span className="font-bold">{formatCurrency(selectedProject.ebitda)}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-muted-foreground">Margin %</span>
                      <span className="font-medium">{selectedProject.marginPercent}%</span>
                    </div>
                  </div>
                </div>

                {/* Breakdown */}
                <div>
                  <h4 className="font-semibold mb-3">Breakdown</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-medium mb-1">Revenue Components</div>
                      <div className="pl-4 space-y-1 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Unit Sales</span>
                          <span>{formatCurrency(selectedProject.revenue * 0.95)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Upgrades & Options</span>
                          <span>{formatCurrency(selectedProject.revenue * 0.05)}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="font-medium mb-1">Cost Components</div>
                      <div className="pl-4 space-y-1 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>CapEx (Construction)</span>
                          <span>{formatCurrency(selectedProject.directCosts * 0.70)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>OpEx (Operations)</span>
                          <span>{formatCurrency(selectedProject.directCosts * 0.18)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Variants</span>
                          <span>{formatCurrency(selectedProject.directCosts * 0.07)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Professional Fees</span>
                          <span>{formatCurrency(selectedProject.directCosts * 0.05)}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="font-medium mb-1">Overhead Allocation Preview</div>
                      <div className="pl-4 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Model: {allocationModel.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}</span>
                          <span>{formatCurrency(selectedProject.allocatedFixed)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Chart */}
                <div>
                  <h4 className="font-semibold mb-3">Cumulative Timeline</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={mockCumulativeData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--card))", 
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }}
                        formatter={(value: number) => formatCurrency(value)}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" name="Revenue" strokeWidth={2} />
                      <Line type="monotone" dataKey="costs" stroke="hsl(var(--secondary))" name="Costs" strokeWidth={2} />
                      <Line type="monotone" dataKey="margin" stroke="hsl(var(--chart-3))" name="Margin" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Links */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    Open Construction Dashboard
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Open Economic Movements
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
