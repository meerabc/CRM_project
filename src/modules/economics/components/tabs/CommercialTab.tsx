import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import {
  TrendingUp,
  Users,
  Calendar,
  Star,
  MoreVertical,
  Download,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";

// Mock data
const mockCommercialData = [
  {
    id: "1",
    projectName: "Skyline Residences",
    absorptionRate: 78,
    occupancyRate: 85,
    conversionRate: 24,
    avgDOM: 45,
    unitsSold: 156,
    unitsTotal: 200,
    pricePerSqm: 4200,
    csatScore: 4.6,
    status: "Selling",
  },
  {
    id: "2",
    projectName: "Marina Bay Complex",
    absorptionRate: 92,
    occupancyRate: 95,
    conversionRate: 31,
    avgDOM: 28,
    unitsSold: 184,
    unitsTotal: 200,
    pricePerSqm: 5800,
    csatScore: 4.8,
    status: "Selling",
  },
  {
    id: "3",
    projectName: "Green Valley Villas",
    absorptionRate: 45,
    occupancyRate: 60,
    conversionRate: 18,
    avgDOM: 89,
    unitsSold: 27,
    unitsTotal: 60,
    pricePerSqm: 3200,
    csatScore: 4.2,
    status: "Launched",
  },
  {
    id: "4",
    projectName: "Urban Hub Offices",
    absorptionRate: 88,
    occupancyRate: 90,
    conversionRate: 28,
    avgDOM: 35,
    unitsSold: 44,
    unitsTotal: 50,
    pricePerSqm: 6500,
    csatScore: 4.7,
    status: "Selling",
  },
];

const absorptionTrendData = [
  { month: "Jan", rate: 45 },
  { month: "Feb", rate: 52 },
  { month: "Mar", rate: 58 },
  { month: "Apr", rate: 65 },
  { month: "May", rate: 71 },
  { month: "Jun", rate: 78 },
];

const funnelData = [
  { name: "Leads", value: 5000, fill: "hsl(var(--primary))" },
  { name: "Qualified", value: 3200, fill: "hsl(var(--chart-2))" },
  { name: "Visits", value: 1800, fill: "hsl(var(--chart-3))" },
  { name: "Offers", value: 950, fill: "hsl(var(--chart-4))" },
  { name: "Sales", value: 467, fill: "hsl(var(--chart-5))" },
];

const domData = mockCommercialData.map((p) => ({
  project: p.projectName,
  days: p.avgDOM,
}));

const csatData = [
  { rating: "5 Stars", count: 245, fill: "hsl(var(--chart-1))" },
  { rating: "4 Stars", count: 182, fill: "hsl(var(--chart-2))" },
  { rating: "3 Stars", count: 67, fill: "hsl(var(--chart-3))" },
  { rating: "2 Stars", count: 23, fill: "hsl(var(--chart-4))" },
  { rating: "1 Star", count: 8, fill: "hsl(var(--chart-5))" },
];

export default function CommercialTab() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleRowClick = (project: any) => {
    setSelectedProject(project);
  };

  const handleSelectRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === mockCommercialData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mockCommercialData.map((p) => p.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Portfolio Absorption Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75.8%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Lead-to-Sale Conversion
            </CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25.4%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Average conversion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Days on Market
            </CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">49 days</div>
            <p className="text-xs text-muted-foreground mt-1">
              Portfolio average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Customer Satisfaction
            </CardTitle>
            <Star className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6 / 5.0</div>
            <p className="text-xs text-muted-foreground mt-1">CSAT score</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Product Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="office">Office</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Marketing Channel</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="All channels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Channels</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="social">Social Media</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="broker">Broker</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="launched">Launched</SelectItem>
                  <SelectItem value="selling">Selling</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Search Project</Label>
              <Input
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Commercial Performance Overview</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={
                        selectedRows.length === mockCommercialData.length
                      }
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Absorption Rate</TableHead>
                  <TableHead>Occupancy Rate</TableHead>
                  <TableHead>Conversion</TableHead>
                  <TableHead>Avg DOM</TableHead>
                  <TableHead>Units Sold/Total</TableHead>
                  <TableHead>Price/sqm</TableHead>
                  <TableHead>CSAT</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCommercialData.map((project) => (
                  <TableRow
                    key={project.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleRowClick(project)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedRows.includes(project.id)}
                        onCheckedChange={() => handleSelectRow(project.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {project.projectName}
                    </TableCell>
                    <TableCell>{project.absorptionRate}%</TableCell>
                    <TableCell>{project.occupancyRate}%</TableCell>
                    <TableCell>{project.conversionRate}%</TableCell>
                    <TableCell>{project.avgDOM} days</TableCell>
                    <TableCell>
                      {project.unitsSold} / {project.unitsTotal}
                    </TableCell>
                    <TableCell>€{project.pricePerSqm.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {project.csatScore}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          project.status === "Selling"
                            ? "bg-green-50 text-green-700"
                            : project.status === "Launched"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-gray-50 text-gray-700"
                        }`}
                      >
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
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Export Data</DropdownMenuItem>
                          <DropdownMenuItem>View Analytics</DropdownMenuItem>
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Absorption Rate Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Absorption Rate Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={absorptionTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="Absorption Rate %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead-to-Sale Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Lead-to-Sale Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <FunnelChart>
                <Tooltip />
                <Funnel dataKey="value" data={funnelData} isAnimationActive>
                  <LabelList
                    position="right"
                    fill="#000"
                    stroke="none"
                    dataKey="name"
                  />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Average Days on Market */}
        <Card>
          <CardHeader>
            <CardTitle>Average Days on Market per Project</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={domData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="project" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="days" fill="hsl(var(--chart-3))" name="Days" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* CSAT Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>CSAT Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={csatData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ rating, percent }) =>
                    `${rating}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {csatData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Summary Strip */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Health Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Best-selling Project
              </p>
              <p className="text-sm font-semibold">Marina Bay Complex</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Slowest-selling Project
              </p>
              <p className="text-sm font-semibold">Green Valley Villas</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Average Portfolio DOM
              </p>
              <p className="text-sm font-semibold">49 days</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Portfolio Conversion
              </p>
              <p className="text-sm font-semibold">25.4%</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Inventory Available
              </p>
              <p className="text-sm font-semibold">99 units</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Sales Pace</p>
              <p className="text-sm font-semibold text-green-600">Strong</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Side Panel */}
      <Sheet open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <SheetContent className="overflow-y-auto">
          {selectedProject && (
            <>
              <SheetHeader>
                <SheetTitle>{selectedProject.projectName}</SheetTitle>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {/* Sales Snapshot */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm">Sales Snapshot</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Absorption Rate
                      </span>
                      <span className="font-medium">
                        {selectedProject.absorptionRate}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Units Sold</span>
                      <span className="font-medium">
                        {selectedProject.unitsSold} / {selectedProject.unitsTotal}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avg DOM</span>
                      <span className="font-medium">
                        {selectedProject.avgDOM} days
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price/sqm</span>
                      <span className="font-medium">
                        €{selectedProject.pricePerSqm.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Funnel Overview */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm">Funnel Overview</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Lead</span>
                      <span className="font-medium">1,250</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Qualified</span>
                      <span className="font-medium">800 (64%)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Visit</span>
                      <span className="font-medium">450 (56%)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Offer</span>
                      <span className="font-medium">238 (53%)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Sale</span>
                      <span className="font-medium">
                        {selectedProject.unitsSold} ({selectedProject.conversionRate}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Marketing Insights */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm">Marketing Insights</h3>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        Top Channel:
                      </span>
                      <span className="font-medium ml-2">Website (45%)</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        Cost per Lead:
                      </span>
                      <span className="font-medium ml-2">€125</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        Lead Quality:
                      </span>
                      <span className="font-medium ml-2 text-green-600">
                        High
                      </span>
                    </div>
                  </div>
                </div>

                {/* Customer Experience */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm">Customer Experience</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground">CSAT Score:</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">
                          {selectedProject.csatScore} / 5.0
                        </span>
                      </div>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground mb-1">
                        Recent Feedback:
                      </p>
                      <p className="text-xs italic">
                        "Excellent location and modern finishes. Sales team was
                        very professional."
                      </p>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        Post-sale Issues:
                      </span>
                      <span className="font-medium ml-2 text-green-600">
                        Low (3%)
                      </span>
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
