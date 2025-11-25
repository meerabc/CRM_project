import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { 
  HardHat, 
  TrendingUp, 
  AlertTriangle, 
  Activity,
  Search,
  MoreVertical,
  Download,
  Hammer,
  Calendar,
  DollarSign,
} from "lucide-react";

// Mock data for operational projects
const mockOperationsData = [
  {
    id: "1",
    name: "Skyline Residences",
    costPerSqm: 1850,
    scheduleVariance: -5,
    budgetVariance: 2.3,
    progress: 68,
    defectRate: 1.8,
    esgScore: 85,
    nextMilestone: "2025-02-15",
    status: "Under Construction",
    type: "Residential",
    contractor: "BuildCorp Ltd",
    area: "Downtown",
  },
  {
    id: "2",
    name: "Harbor View Complex",
    costPerSqm: 2100,
    scheduleVariance: 12,
    budgetVariance: -4.1,
    progress: 82,
    defectRate: 2.5,
    esgScore: 78,
    nextMilestone: "2025-01-28",
    status: "Near Completion",
    type: "Mixed-use",
    contractor: "Premier Construction",
    area: "Waterfront",
  },
  {
    id: "3",
    name: "Green Valley Homes",
    costPerSqm: 1650,
    scheduleVariance: -8,
    budgetVariance: 1.2,
    progress: 95,
    defectRate: 1.2,
    esgScore: 92,
    nextMilestone: "2025-01-20",
    status: "Near Completion",
    type: "Residential",
    contractor: "EcoBuilders Inc",
    area: "Suburbs",
  },
  {
    id: "4",
    name: "Metro Office Tower",
    costPerSqm: 2450,
    scheduleVariance: 3,
    budgetVariance: -1.8,
    progress: 45,
    defectRate: 2.1,
    esgScore: 81,
    nextMilestone: "2025-03-10",
    status: "Under Construction",
    type: "Commercial",
    contractor: "BuildCorp Ltd",
    area: "Business District",
  },
  {
    id: "5",
    name: "Lakeside Villas",
    costPerSqm: 1920,
    scheduleVariance: 0,
    budgetVariance: 0.5,
    progress: 28,
    defectRate: 1.5,
    esgScore: 88,
    nextMilestone: "2025-04-05",
    status: "Under Construction",
    type: "Residential",
    contractor: "Premier Construction",
    area: "Lake District",
  },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function OperationsTab() {
  const [selectedProject, setSelectedProject] = useState<typeof mockOperationsData[0] | null>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [contractorFilter, setContractorFilter] = useState("all");

  // Calculate operational totals
  const avgCostPerSqm = Math.round(mockOperationsData.reduce((sum, p) => sum + p.costPerSqm, 0) / mockOperationsData.length);
  const avgScheduleVariance = Math.round(mockOperationsData.reduce((sum, p) => sum + p.scheduleVariance, 0) / mockOperationsData.length);
  const avgBudgetVariance = (mockOperationsData.reduce((sum, p) => sum + p.budgetVariance, 0) / mockOperationsData.length).toFixed(1);
  const avgProgress = Math.round(mockOperationsData.reduce((sum, p) => sum + p.progress, 0) / mockOperationsData.length);

  // Filter projects
  const filteredProjects = mockOperationsData.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    const matchesStage = stageFilter === "all" || project.status === stageFilter;
    const matchesContractor = contractorFilter === "all" || project.contractor === contractorFilter;
    return matchesSearch && matchesType && matchesStage && matchesContractor;
  });

  // Chart data - Schedule Variance
  const scheduleVarianceData = filteredProjects.map(p => ({
    name: p.name.split(' ')[0],
    variance: p.scheduleVariance,
  }));

  // Chart data - Budget Variance
  const budgetVarianceData = filteredProjects.map(p => ({
    name: p.name.split(' ')[0],
    planned: 100,
    actual: 100 + p.budgetVariance,
  }));

  // Chart data - Defect Rate Trend (mock timeline)
  const defectRateData = [
    { month: 'Aug', rate: 2.8 },
    { month: 'Sep', rate: 2.5 },
    { month: 'Oct', rate: 2.2 },
    { month: 'Nov', rate: 1.9 },
    { month: 'Dec', rate: 1.8 },
  ];

  // ESG Radar Chart data
  const esgData = [
    { metric: 'Energy Efficiency', value: 82 },
    { metric: 'Water Usage', value: 75 },
    { metric: 'Materials', value: 88 },
    { metric: 'Waste Mgmt', value: 79 },
    { metric: 'Safety', value: 91 },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const totalCapEx = 185000000;
  const consumedCapEx = 124500000;
  const remainingCapEx = totalCapEx - consumedCapEx;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Operations & Delivery KPIs</h2>
        <p className="text-muted-foreground mt-2">
          Operational performance metrics: construction cost per sqm, schedule variance, budget variance, quality/defect rate, ESG-related indicators.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Construction Cost</CardTitle>
            <HardHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{avgCostPerSqm.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Per sqm (portfolio avg)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Schedule Variance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {avgScheduleVariance > 0 ? '+' : ''}{avgScheduleVariance} days
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Portfolio average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Variance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {parseFloat(avgBudgetVariance) > 0 ? '+' : ''}{avgBudgetVariance}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              CapEx / OpEx variance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Progress Index</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgProgress}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Overall completion
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by project name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Project Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Residential">Residential</SelectItem>
                <SelectItem value="Commercial">Commercial</SelectItem>
                <SelectItem value="Mixed-use">Mixed-use</SelectItem>
                <SelectItem value="Hospitality">Hospitality</SelectItem>
              </SelectContent>
            </Select>
            <Select value={contractorFilter} onValueChange={setContractorFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Contractor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Contractors</SelectItem>
                <SelectItem value="BuildCorp Ltd">BuildCorp Ltd</SelectItem>
                <SelectItem value="Premier Construction">Premier Construction</SelectItem>
                <SelectItem value="EcoBuilders Inc">EcoBuilders Inc</SelectItem>
              </SelectContent>
            </Select>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Under Construction">Under Construction</SelectItem>
                <SelectItem value="Near Completion">Near Completion</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
          {selectedRows.length > 0 && (
            <div className="flex items-center gap-2 mt-4">
              <span className="text-sm text-muted-foreground">
                {selectedRows.length} selected
              </span>
              <Button variant="outline" size="sm">
                Export Selected
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Table */}
      {filteredProjects.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Operational Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={selectedRows.length === filteredProjects.length}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedRows(filteredProjects.map(p => p.id));
                          } else {
                            setSelectedRows([]);
                          }
                        }}
                      />
                    </TableHead>
                    <TableHead>Project Name</TableHead>
                    <TableHead className="text-right">Cost/sqm (€)</TableHead>
                    <TableHead className="text-right">Schedule Var</TableHead>
                    <TableHead className="text-right">Budget Var (%)</TableHead>
                    <TableHead className="text-right">Progress (%)</TableHead>
                    <TableHead className="text-right">Defect Rate (%)</TableHead>
                    <TableHead className="text-right">ESG Score</TableHead>
                    <TableHead>Next Milestone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.map((project) => (
                    <TableRow
                      key={project.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedProject(project)}
                    >
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedRows.includes(project.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedRows([...selectedRows, project.id]);
                            } else {
                              setSelectedRows(selectedRows.filter(id => id !== project.id));
                            }
                          }}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{project.name}</TableCell>
                      <TableCell className="text-right">€{project.costPerSqm.toLocaleString()}</TableCell>
                      <TableCell className={`text-right font-medium ${project.scheduleVariance < 0 ? 'text-primary' : 'text-destructive'}`}>
                        {project.scheduleVariance > 0 ? '+' : ''}{project.scheduleVariance}d
                      </TableCell>
                      <TableCell className={`text-right font-medium ${Math.abs(project.budgetVariance) < 3 ? 'text-primary' : 'text-destructive'}`}>
                        {project.budgetVariance > 0 ? '+' : ''}{project.budgetVariance}%
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{project.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{project.defectRate}%</TableCell>
                      <TableCell className="text-right">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          project.esgScore >= 85 ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                        }`}>
                          {project.esgScore}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{new Date(project.nextMilestone).toLocaleDateString()}</span>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {project.status}
                        </span>
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-background">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Export Report</DropdownMenuItem>
                            <DropdownMenuItem>Schedule SAL</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-12">
            <div className="text-center space-y-4">
              <Hammer className="h-12 w-12 mx-auto text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold">No operational data available</h3>
                <p className="text-muted-foreground mt-2">
                  Add or connect a construction project to view operational KPIs.
                </p>
              </div>
              <Button>Open Construction Management</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Schedule Variance */}
        <Card>
          <CardHeader>
            <CardTitle>Schedule Variance (Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={scheduleVarianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar dataKey="variance" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Budget Variance */}
        <Card>
          <CardHeader>
            <CardTitle>Budget Variance (Baseline vs Actual)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetVarianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Legend />
                <Bar dataKey="planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="Planned" />
                <Bar dataKey="actual" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Defect Rate Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Defect Rate Trend (Portfolio)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={defectRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ESG Placeholder Area */}
      <Card>
        <CardHeader>
          <CardTitle>ESG Performance (Placeholders Only)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={esgData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" stroke="hsl(var(--muted-foreground))" />
                <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" />
                <Radar 
                  name="ESG Score" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.3} 
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex flex-col justify-center space-y-4">
              <p className="text-sm text-muted-foreground">
                ESG indicators are placeholders for future compliance integrations.
              </p>
              {esgData.map((item, index) => (
                <div key={item.metric} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.metric}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-8">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Summary Bar */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Operations Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Avg Cost per sqm</p>
              <p className="text-xl font-bold mt-1">€{avgCostPerSqm.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Schedule Variance</p>
              <p className="text-xl font-bold mt-1">
                {avgScheduleVariance > 0 ? '+' : ''}{avgScheduleVariance}d
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total CapEx Consumed</p>
              <p className="text-xl font-bold mt-1">{formatCurrency(consumedCapEx)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Remaining CapEx</p>
              <p className="text-xl font-bold mt-1 text-primary">{formatCurrency(remainingCapEx)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Aggregate Progress</p>
              <p className="text-xl font-bold mt-1">{avgProgress}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quality Score</p>
              <p className="text-xl font-bold mt-1">87/100</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Project Detail Side Panel */}
      <Sheet open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selectedProject && (
            <>
              <SheetHeader>
                <SheetTitle>{selectedProject.name}</SheetTitle>
              </SheetHeader>
              <div className="space-y-6 mt-6">
                {/* Construction Status */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Construction Status</h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Current Progress</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-muted rounded-full h-3">
                          <div 
                            className="bg-primary h-3 rounded-full" 
                            style={{ width: `${selectedProject.progress}%` }}
                          />
                        </div>
                        <span className="text-lg font-semibold">{selectedProject.progress}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Schedule Status</p>
                        <p className={`text-lg font-semibold ${selectedProject.scheduleVariance < 0 ? 'text-primary' : 'text-destructive'}`}>
                          {selectedProject.scheduleVariance > 0 ? '+' : ''}{selectedProject.scheduleVariance} days
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Next Milestone</p>
                        <p className="text-lg font-semibold">
                          {new Date(selectedProject.nextMilestone).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cost & Variance */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Cost & Variance</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Cost per sqm</p>
                      <p className="text-lg font-semibold">€{selectedProject.costPerSqm.toLocaleString()}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Budget Variance</p>
                      <p className={`text-lg font-semibold ${Math.abs(selectedProject.budgetVariance) < 3 ? 'text-primary' : 'text-destructive'}`}>
                        {selectedProject.budgetVariance > 0 ? '+' : ''}{selectedProject.budgetVariance}%
                      </p>
                    </div>
                    <div className="space-y-1 col-span-2">
                      <p className="text-sm text-muted-foreground">Cost-to-Complete (CTC)</p>
                      <p className="text-lg font-semibold">€12.5M</p>
                    </div>
                  </div>
                </div>

                {/* Quality & ESG */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Quality & ESG</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Defect Rate</p>
                      <p className="text-lg font-semibold">{selectedProject.defectRate}%</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">ESG Score</p>
                      <p className="text-lg font-semibold">{selectedProject.esgScore}/100</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Energy Class</p>
                      <p className="text-lg font-semibold">A+</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Sustainable Materials</p>
                      <p className="text-lg font-semibold">82%</p>
                    </div>
                  </div>
                </div>

                {/* Milestones & Events */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Milestones & Upcoming Events</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Next Milestone</p>
                        <p className="text-xs text-muted-foreground">Structural Completion</p>
                      </div>
                      <span className="text-sm font-semibold">
                        {new Date(selectedProject.nextMilestone).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Last SAL</p>
                        <p className="text-xs text-muted-foreground">Progress verification</p>
                      </div>
                      <span className="text-sm font-semibold">12/15/2024</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Next Scheduled SAL</p>
                        <p className="text-xs text-muted-foreground">Monthly inspection</p>
                      </div>
                      <span className="text-sm font-semibold">01/20/2025</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
