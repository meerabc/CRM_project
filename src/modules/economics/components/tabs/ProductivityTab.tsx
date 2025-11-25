import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  AlertTriangle,
  Activity,
  ExternalLink,
  ArrowUpDown
} from "lucide-react";

// Mock data
const mockUtilizationData = [
  { name: "Marco Rossi", utilization: 80, type: "Corporate" },
  { name: "Laura Bianchi", utilization: 100, type: "Project-Based" },
  { name: "Giuseppe Verdi", utilization: 100, type: "Corporate" },
  { name: "Anna Ferrari", utilization: 0, type: "Corporate" },
  { name: "Luca Romano", utilization: 90, type: "Corporate" },
  { name: "Sofia Marino", utilization: 80, type: "Project-Based" },
  { name: "Paolo Conti", utilization: 100, type: "Corporate" },
  { name: "Elena Ricci", utilization: 45, type: "Corporate" },
  { name: "Andrea Gallo", utilization: 110, type: "Project-Based" }
];

const mockProjectHRCost = [
  {
    id: "1",
    project: "Residenza Milano Centro",
    hrCost: 45000,
    hrCostPercent: 12.5,
    variance: 5,
    allocatedResources: 4,
    status: "Construction"
  },
  {
    id: "2",
    project: "Torre Bicocca",
    hrCost: 58000,
    hrCostPercent: 14.2,
    variance: -3,
    allocatedResources: 5,
    status: "Construction"
  },
  {
    id: "3",
    project: "Villa Monza",
    hrCost: 22000,
    hrCostPercent: 11.8,
    variance: 0,
    allocatedResources: 2,
    status: "Completed"
  },
  {
    id: "4",
    project: "Nuovo Quartiere Roma",
    hrCost: 35000,
    hrCostPercent: 15.5,
    variance: 8,
    allocatedResources: 3,
    status: "Design"
  }
];

const mockProjectRoleBreakdown = [
  {
    project: "Residenza Milano",
    PM: 15000,
    DL: 18000,
    CSE: 8000,
    Technicians: 3000,
    Admin: 1000
  },
  {
    project: "Torre Bicocca",
    PM: 18000,
    DL: 22000,
    CSE: 10000,
    Technicians: 6000,
    Admin: 2000
  },
  {
    project: "Villa Monza",
    PM: 8000,
    DL: 10000,
    CSE: 3000,
    Technicians: 1000,
    Admin: 0
  },
  {
    project: "Nuovo Quartiere",
    PM: 12000,
    DL: 0,
    CSE: 5000,
    Technicians: 15000,
    Admin: 3000
  }
];

const mockRoleDistribution = [
  { name: "Project Manager", value: 53000, color: "hsl(var(--chart-1))" },
  { name: "Site Director (DL)", value: 50000, color: "hsl(var(--chart-2))" },
  { name: "Safety Coordinator (CSE)", value: 26000, color: "hsl(var(--chart-3))" },
  { name: "Technicians", value: 25000, color: "hsl(var(--chart-4))" },
  { name: "Admin / Finance", value: 18000, color: "hsl(var(--chart-5))" },
  { name: "Marketing", value: 8000, color: "hsl(var(--secondary))" },
  { name: "IT", value: 5000, color: "hsl(var(--muted))" }
];

const mockHeatmapData = [
  {
    resource: "Marco Rossi",
    allocations: { "Residenza Milano": 50, "Torre Bicocca": 30, "Villa Monza": 0, "Nuovo Quartiere": 0 }
  },
  {
    resource: "Laura Bianchi",
    allocations: { "Residenza Milano": 100, "Torre Bicocca": 0, "Villa Monza": 0, "Nuovo Quartiere": 0 }
  },
  {
    resource: "Giuseppe Verdi",
    allocations: { "Residenza Milano": 40, "Torre Bicocca": 40, "Villa Monza": 20, "Nuovo Quartiere": 0 }
  },
  {
    resource: "Luca Romano",
    allocations: { "Residenza Milano": 0, "Torre Bicocca": 60, "Villa Monza": 0, "Nuovo Quartiere": 30 }
  },
  {
    resource: "Sofia Marino",
    allocations: { "Residenza Milano": 0, "Torre Bicocca": 0, "Villa Monza": 0, "Nuovo Quartiere": 80 }
  },
  {
    resource: "Paolo Conti",
    allocations: { "Residenza Milano": 45, "Torre Bicocca": 55, "Villa Monza": 0, "Nuovo Quartiere": 0 }
  }
];

const mockTimelineData = [
  { month: "Jan", cost: 25000, expected: 22000 },
  { month: "Feb", cost: 28000, expected: 24000 },
  { month: "Mar", cost: 32000, expected: 28000 },
  { month: "Apr", cost: 35000, expected: 30000 },
  { month: "May", cost: 40000, expected: 33000 },
  { month: "Jun", cost: 45000, expected: 35000 }
];

const projects = ["Residenza Milano", "Torre Bicocca", "Villa Monza", "Nuovo Quartiere"];

export default function ProductivityTab() {
  const [period, setPeriod] = useState<"monthly" | "quarterly" | "yearly">("monthly");
  const [selectedDate, setSelectedDate] = useState("June 2024");
  const [filterRole, setFilterRole] = useState("all");
  const [filterProject, setFilterProject] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [showOnlyProjectBased, setShowOnlyProjectBased] = useState(false);
  const [showOverloadedOnly, setShowOverloadedOnly] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof mockProjectHRCost[0] | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization === 0) return "#94a3b8";
    if (utilization < 50) return "#3b82f6";
    if (utilization < 70) return "#eab308";
    if (utilization <= 100) return "#22c55e";
    return "#ef4444";
  };

  const getHeatmapColor = (value: number) => {
    if (value === 0) return "bg-muted";
    if (value < 30) return "bg-blue-100";
    if (value < 60) return "bg-blue-300";
    if (value < 90) return "bg-blue-500";
    return "bg-blue-700";
  };

  const getHeatmapTextColor = (value: number) => {
    if (value >= 60) return "text-white";
    return "text-foreground";
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      Construction: "default",
      Design: "outline",
      Completed: "secondary"
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const getVarianceBadge = (variance: number) => {
    if (variance === 0) return <Badge variant="outline">On Budget</Badge>;
    if (variance > 0) return <Badge variant="destructive">+{variance}%</Badge>;
    return <Badge variant="secondary" className="bg-green-500">{variance}%</Badge>;
  };

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedProjectData = [...mockProjectHRCost].sort((a, b) => {
    if (!sortConfig) return 0;
    const aValue = a[sortConfig.key as keyof typeof a];
    const bValue = b[sortConfig.key as keyof typeof b];
    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const filteredUtilizationData = mockUtilizationData.filter(r => {
    const matchProjectBased = !showOnlyProjectBased || r.type === "Project-Based";
    const matchOverloaded = !showOverloadedOnly || r.utilization > 100;
    return matchProjectBased && matchOverloaded;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold">HR Productivity & Costs</h2>
          <p className="text-muted-foreground mt-1">
            Analyze HR workload, allocation efficiency, and cost impact across projects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Navigate to Tab 1
              const tabTrigger = document.querySelector('[value="resources"]') as HTMLElement;
              tabTrigger?.click();
            }}
          >
            Open Resource Registry
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Navigate to Tab 2
              const tabTrigger = document.querySelector('[value="allocation"]') as HTMLElement;
              tabTrigger?.click();
            }}
          >
            Open Allocation Matrix
          </Button>
          <Select value={period} onValueChange={(v) => setPeriod(v as any)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card z-50">
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card z-50">
              <SelectItem value="June 2024">June 2024</SelectItem>
              <SelectItem value="May 2024">May 2024</SelectItem>
              <SelectItem value="Q2 2024">Q2 2024</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger>
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="pm">Project Manager</SelectItem>
                <SelectItem value="dl">Site Director (DL)</SelectItem>
                <SelectItem value="cse">Safety Coordinator (CSE)</SelectItem>
                <SelectItem value="tech">Technical</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterProject} onValueChange={setFilterProject}>
              <SelectTrigger>
                <SelectValue placeholder="All Projects" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Projects</SelectItem>
                {mockProjectHRCost.map(p => (
                  <SelectItem key={p.id} value={p.id}>{p.project}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger>
                <SelectValue placeholder="Resource Type" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Corporate">Corporate</SelectItem>
                <SelectItem value="Project-Based">Project-Based</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <Switch
                id="overloaded-filter"
                checked={showOverloadedOnly}
                onCheckedChange={setShowOverloadedOnly}
              />
              <Label htmlFor="overloaded-filter" className="cursor-pointer text-sm">
                Show Only Overloaded
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total HR Cost
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(185000)}</div>
            <p className="text-xs text-muted-foreground mt-1">Selected Period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              HR Cost to Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(160000)}</div>
            <p className="text-xs text-green-600 mt-1">86.5% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Corporate Overhead
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(25000)}</div>
            <p className="text-xs text-muted-foreground mt-1">Unallocated HR</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">+5% vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overloaded Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">2</div>
              <Badge variant="destructive">Alert</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Above 100% allocation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Underused Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">3</div>
              <Badge variant="secondary">Review</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Under 50% allocation</p>
          </CardContent>
        </Card>
      </div>

      {/* Resource Utilization Chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Resource Utilization Overview</CardTitle>
          <div className="flex items-center gap-2">
            <Switch
              checked={showOnlyProjectBased}
              onCheckedChange={setShowOnlyProjectBased}
            />
            <Label className="text-sm">Show only project-based resources</Label>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={filteredUtilizationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis type="number" className="text-xs" domain={[0, 120]} />
              <YAxis dataKey="name" type="category" width={150} className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
                formatter={(value: number) => [`${value}%`, "Utilization"]}
              />
              <Bar dataKey="utilization" name="Utilization %">
                {filteredUtilizationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getUtilizationColor(entry.utilization)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#ef4444] rounded" />
              <span>Overloaded (&gt;100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#22c55e] rounded" />
              <span>Balanced (70–100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#eab308] rounded" />
              <span>Moderate (50–70%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#3b82f6] rounded" />
              <span>Underused (&lt;50%)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Project HR Cost Impact */}
      <Card>
        <CardHeader>
          <CardTitle>HR Cost per Project / SPV</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Button variant="ghost" size="sm" onClick={() => handleSort("project")}>
                      Project
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("hrCost")}>
                      HR Cost (€)
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleSort("hrCostPercent")}>
                      % of Project Budget
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">Variance</TableHead>
                  <TableHead className="text-center">Allocated Resources</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedProjectData.map((project) => (
                    <TableRow
                      key={project.id}
                      className="cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => setSelectedProject(project)}
                      title="Click to view details"
                    >
                    <TableCell className="font-medium">{project.project}</TableCell>
                    <TableCell className="text-right font-semibold">
                      {formatCurrency(project.hrCost)}
                    </TableCell>
                    <TableCell className="text-right">{project.hrCostPercent}%</TableCell>
                    <TableCell className="text-center">{getVarianceBadge(project.variance)}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{project.allocatedResources} resources</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(project.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Stacked Bar Chart */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-4">HR Cost Breakdown by Role</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockProjectRoleBreakdown}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="project" className="text-xs" />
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
                <Bar dataKey="PM" stackId="a" fill="hsl(var(--chart-1))" name="Project Manager" />
                <Bar dataKey="DL" stackId="a" fill="hsl(var(--chart-2))" name="Site Director" />
                <Bar dataKey="CSE" stackId="a" fill="hsl(var(--chart-3))" name="Safety Coordinator" />
                <Bar dataKey="Technicians" stackId="a" fill="hsl(var(--chart-4))" name="Technicians" />
                <Bar dataKey="Admin" stackId="a" fill="hsl(var(--chart-5))" name="Admin" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Role-Based Cost Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Role Cost Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={mockRoleDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={140}
                fill="#8884d8"
                dataKey="value"
              >
                {mockRoleDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Allocation Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Allocation Heatmap (Resources × Projects)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-3 text-left font-semibold bg-muted min-w-[150px]">
                    Resource
                  </th>
                  {projects.map(project => (
                    <th key={project} className="border p-3 text-center font-semibold bg-muted min-w-[120px]">
                      {project}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockHeatmapData.map((row) => (
                  <tr key={row.resource}>
                    <td className="border p-3 font-medium bg-muted/30">{row.resource}</td>
                    {projects.map(project => {
                      const value = row.allocations[project as keyof typeof row.allocations] || 0;
                      return (
                        <td
                          key={project}
                          className={`border p-3 text-center font-semibold ${getHeatmapColor(value)} ${getHeatmapTextColor(value)}`}
                        >
                          {value > 0 ? `${value}%` : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm">
            <span className="text-muted-foreground">Allocation Intensity:</span>
            <div className="flex items-center gap-2">
              <div className="w-8 h-4 bg-blue-100 border" />
              <span>0–30%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-4 bg-blue-300 border" />
              <span>30–60%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-4 bg-blue-500 border" />
              <span>60–90%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-4 bg-blue-700 border" />
              <span>90–100%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Side Panel - Project HR Impact Details */}
      <Sheet open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
          {selectedProject && (
            <>
              <SheetHeader>
                <SheetTitle>Project HR Impact Details</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Project Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">{selectedProject.project}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      {getStatusBadge(selectedProject.status)}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total HR Cost</span>
                      <span className="font-semibold">{formatCurrency(selectedProject.hrCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">% of Project Budget</span>
                      <span className="font-medium">{selectedProject.hrCostPercent}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">HR Cost Variance</span>
                      {getVarianceBadge(selectedProject.variance)}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Allocated Resources</span>
                      <Badge variant="outline">{selectedProject.allocatedResources} resources</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Resource Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Resource Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "Marco Rossi", role: "PM", type: "Corporate", allocation: 50, cost: 15000 },
                      { name: "Laura Bianchi", role: "DL", type: "Project-Based", allocation: 100, cost: 18000 },
                      { name: "Giuseppe Verdi", role: "CSE", type: "Corporate", allocation: 40, cost: 8000 },
                      { name: "Paolo Conti", role: "Engineer", type: "Corporate", allocation: 45, cost: 4000 }
                    ].map((resource, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{resource.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {resource.role} • {resource.type}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(resource.cost)}</div>
                          <div className="text-sm text-muted-foreground">{resource.allocation}% allocated</div>
                        </div>
                      </div>
                    ))}
                    <Button variant="link" className="w-full">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View All Resource Details
                    </Button>
                  </CardContent>
                </Card>

                {/* HR Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">HR Cost Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={mockTimelineData}>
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
                        <Line
                          type="monotone"
                          dataKey="cost"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          name="Actual Cost"
                        />
                        <Line
                          type="monotone"
                          dataKey="expected"
                          stroke="hsl(var(--muted-foreground))"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          name="Expected Cost"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Links */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open in Allocation Matrix
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open Project Dashboard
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
