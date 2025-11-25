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
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Percent,
  Search,
  MoreVertical,
  Download,
  Building2,
} from "lucide-react";

// Mock data for portfolio projects
const mockProjects = [
  {
    id: "1",
    name: "Skyline Residences",
    gdv: 45000000,
    totalCost: 32000000,
    roi: 40.6,
    irr: 18.5,
    noi: 2800000,
    capRate: 6.2,
    marginPerSqm: 850,
    ltv: 65,
    status: "Under Construction",
    type: "Residential",
    area: "Downtown",
  },
  {
    id: "2",
    name: "Harbor View Complex",
    gdv: 68000000,
    totalCost: 52000000,
    roi: 30.8,
    irr: 15.2,
    noi: 4200000,
    capRate: 6.2,
    marginPerSqm: 720,
    ltv: 70,
    status: "Near Completion",
    type: "Mixed-use",
    area: "Waterfront",
  },
  {
    id: "3",
    name: "Green Valley Homes",
    gdv: 28000000,
    totalCost: 19500000,
    roi: 43.6,
    irr: 19.8,
    noi: 1650000,
    capRate: 5.9,
    marginPerSqm: 920,
    ltv: 60,
    status: "Completed",
    type: "Residential",
    area: "Suburbs",
  },
  {
    id: "4",
    name: "Metro Office Tower",
    gdv: 95000000,
    totalCost: 72000000,
    roi: 31.9,
    irr: 16.1,
    noi: 6800000,
    capRate: 7.2,
    marginPerSqm: 1100,
    ltv: 75,
    status: "Under Construction",
    type: "Commercial",
    area: "Business District",
  },
  {
    id: "5",
    name: "Lakeside Villas",
    gdv: 52000000,
    totalCost: 38000000,
    roi: 36.8,
    irr: 17.3,
    noi: 3200000,
    capRate: 6.2,
    marginPerSqm: 890,
    ltv: 68,
    status: "Design",
    type: "Residential",
    area: "Lake District",
  },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function PortfolioTab() {
  const [selectedProject, setSelectedProject] = useState<typeof mockProjects[0] | null>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");

  // Calculate portfolio totals
  const totalGDV = mockProjects.reduce((sum, p) => sum + p.gdv, 0);
  const totalCost = mockProjects.reduce((sum, p) => sum + p.totalCost, 0);
  const portfolioROI = ((totalGDV - totalCost) / totalCost * 100).toFixed(1);
  const weightedIRR = (mockProjects.reduce((sum, p) => sum + p.irr * p.gdv, 0) / totalGDV).toFixed(1);

  // Filter projects
  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    const matchesStage = stageFilter === "all" || project.status === stageFilter;
    return matchesSearch && matchesType && matchesStage;
  });

  // Chart data
  const roiChartData = filteredProjects.map(p => ({
    name: p.name.split(' ')[0],
    roi: p.roi,
  }));

  const gdvCostChartData = filteredProjects.map(p => ({
    name: p.name.split(' ')[0],
    "Total Cost": p.totalCost / 1000000,
    "GDV": p.gdv / 1000000,
  }));

  const compositionData = [
    { name: 'Residential', value: mockProjects.filter(p => p.type === 'Residential').reduce((sum, p) => sum + p.gdv, 0) },
    { name: 'Commercial', value: mockProjects.filter(p => p.type === 'Commercial').reduce((sum, p) => sum + p.gdv, 0) },
    { name: 'Mixed-use', value: mockProjects.filter(p => p.type === 'Mixed-use').reduce((sum, p) => sum + p.gdv, 0) },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const topPerformer = [...mockProjects].sort((a, b) => b.roi - a.roi)[0];
  const lowPerformer = [...mockProjects].sort((a, b) => a.roi - b.roi)[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Portfolio & Investment KPIs</h2>
        <p className="text-muted-foreground mt-2">
          High-level financial metrics such as ROI, IRR, NOI, Cap Rate, GDV and profit margins per project and portfolio.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total GDV</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalGDV)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Gross Development Value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Project Cost</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCost)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Aggregate Investment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio ROI</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{portfolioROI}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Return on Investment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weighted IRR</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weightedIRR}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Internal Rate of Return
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
              <SelectTrigger className="w-full md:w-[200px]">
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
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Development Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Under Construction">Under Construction</SelectItem>
                <SelectItem value="Near Completion">Near Completion</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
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
            <CardTitle>Portfolio Investment Overview</CardTitle>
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
                    <TableHead className="text-right">GDV (€)</TableHead>
                    <TableHead className="text-right">Total Cost (€)</TableHead>
                    <TableHead className="text-right">ROI (%)</TableHead>
                    <TableHead className="text-right">IRR</TableHead>
                    <TableHead className="text-right">NOI (€)</TableHead>
                    <TableHead className="text-right">Cap Rate (%)</TableHead>
                    <TableHead className="text-right">Margin/sqm</TableHead>
                    <TableHead className="text-right">LTV</TableHead>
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
                      <TableCell className="text-right">{formatCurrency(project.gdv)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(project.totalCost)}</TableCell>
                      <TableCell className="text-right font-medium text-primary">{project.roi}%</TableCell>
                      <TableCell className="text-right">{project.irr}%</TableCell>
                      <TableCell className="text-right">{formatCurrency(project.noi)}</TableCell>
                      <TableCell className="text-right">{project.capRate}%</TableCell>
                      <TableCell className="text-right">€{project.marginPerSqm}</TableCell>
                      <TableCell className="text-right">{project.ltv}%</TableCell>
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
                            <DropdownMenuItem>Export KPIs</DropdownMenuItem>
                            <DropdownMenuItem>Compare</DropdownMenuItem>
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
              <Building2 className="h-12 w-12 mx-auto text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold">No development projects available yet</h3>
                <p className="text-muted-foreground mt-2">
                  Add your first construction project to view investment KPIs.
                </p>
              </div>
              <Button>Open Projects Dashboard</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROI Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>ROI Distribution by Project</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={roiChartData}>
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
                <Bar dataKey="roi" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* GDV vs Total Cost */}
        <Card>
          <CardHeader>
            <CardTitle>GDV vs Total Cost (Portfolio Exposure)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gdvCostChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: '€M', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Legend />
                <Bar dataKey="Total Cost" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="GDV" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Composition */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Composition by Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={compositionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${((entry.value / totalGDV) * 100).toFixed(1)}%`}
                  outerRadius={100}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {compositionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col justify-center space-y-4">
              {compositionData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{formatCurrency(item.value)}</div>
                    <div className="text-xs text-muted-foreground">
                      {((item.value / totalGDV) * 100).toFixed(1)}% of GDV
                    </div>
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
          <CardTitle>Portfolio Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Portfolio GDV</p>
              <p className="text-xl font-bold mt-1">{formatCurrency(totalGDV)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Cost</p>
              <p className="text-xl font-bold mt-1">{formatCurrency(totalCost)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Expected Margin</p>
              <p className="text-xl font-bold mt-1 text-primary">{formatCurrency(totalGDV - totalCost)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Weighted ROI</p>
              <p className="text-xl font-bold mt-1">{portfolioROI}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Top Performer</p>
              <p className="text-sm font-medium mt-1">{topPerformer.name.split(' ')[0]}</p>
              <p className="text-xs text-primary">{topPerformer.roi}% ROI</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Lowest Performer</p>
              <p className="text-sm font-medium mt-1">{lowPerformer.name.split(' ')[0]}</p>
              <p className="text-xs text-muted-foreground">{lowPerformer.roi}% ROI</p>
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
                {/* Financial Overview */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">GDV</p>
                      <p className="text-lg font-semibold">{formatCurrency(selectedProject.gdv)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Total Cost</p>
                      <p className="text-lg font-semibold">{formatCurrency(selectedProject.totalCost)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">ROI</p>
                      <p className="text-lg font-semibold text-primary">{selectedProject.roi}%</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">IRR</p>
                      <p className="text-lg font-semibold">{selectedProject.irr}%</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">NOI</p>
                      <p className="text-lg font-semibold">{formatCurrency(selectedProject.noi)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Cap Rate</p>
                      <p className="text-lg font-semibold">{selectedProject.capRate}%</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Margin per sqm</p>
                      <p className="text-lg font-semibold">€{selectedProject.marginPerSqm}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Estimated Sell-through</p>
                      <p className="text-lg font-semibold">24 months</p>
                    </div>
                  </div>
                </div>

                {/* Financing & Leverage */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Financing & Leverage</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">LTV</p>
                      <p className="text-lg font-semibold">{selectedProject.ltv}%</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">LTC</p>
                      <p className="text-lg font-semibold">72%</p>
                    </div>
                    <div className="space-y-1 col-span-2">
                      <p className="text-sm text-muted-foreground">Outstanding Debt</p>
                      <p className="text-lg font-semibold">{formatCurrency(selectedProject.totalCost * selectedProject.ltv / 100)}</p>
                    </div>
                  </div>
                </div>

                {/* Market Position */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Market Position</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Price per sqm</p>
                      <p className="text-lg font-semibold">€4,250</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Absorption Rate</p>
                      <p className="text-lg font-semibold">3.2 units/mo</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Days on Market</p>
                      <p className="text-lg font-semibold">45 days</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="text-lg font-semibold">{selectedProject.status}</p>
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
