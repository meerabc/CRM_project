import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const leadsOverTimeData = [
  { date: "Jan 1", leads: 45 },
  { date: "Jan 8", leads: 62 },
  { date: "Jan 15", leads: 78 },
  { date: "Jan 22", leads: 95 },
  { date: "Jan 29", leads: 112 },
];

const channelData = [
  { channel: "Google Ads", leads: 485 },
  { channel: "Meta Ads", leads: 392 },
  { channel: "LinkedIn", leads: 148 },
  { channel: "Organic", leads: 267 },
  { channel: "Offline", leads: 93 },
];

const sourceDistribution = [
  { name: "Google", value: 35, color: "#4285F4" },
  { name: "Meta", value: 28, color: "#1877F2" },
  { name: "Organic", value: 20, color: "#10B981" },
  { name: "LinkedIn", value: 10, color: "#0A66C2" },
  { name: "Other", value: 7, color: "#6B7280" },
];

const funnelData = [
  { stage: "Page Views", value: 12450 },
  { stage: "Form Submissions", value: 2847 },
  { stage: "Qualified Leads", value: 1892 },
  { stage: "Appointments", value: 692 },
  { stage: "Sales", value: 148 },
];

const projectPerformance = [
  { project: "Residenza Verde", leads: 486, cpl: "€38.50", conversion: "28.4%", appointments: 138, revenue: "€2.4M" },
  { project: "Torre Marina", leads: 392, cpl: "€45.20", conversion: "22.1%", appointments: 87, revenue: "€1.8M" },
  { project: "Vista Lago", leads: 318, cpl: "€52.80", conversion: "19.5%", appointments: 62, revenue: "€1.2M" },
  { project: "Parco Città", leads: 267, cpl: "€48.90", conversion: "24.7%", appointments: 66, revenue: "€1.5M" },
];

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Leads Over Time */}
      <Card>
        <CardHeader>
          <CardTitle>Leads Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={leadsOverTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
              />
              <Legend />
              <Line type="monotone" dataKey="leads" stroke="hsl(var(--primary))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads per Channel */}
        <Card>
          <CardHeader>
            <CardTitle>Leads per Channel</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={channelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="channel" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                />
                <Bar dataKey="leads" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead Source Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Source Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sourceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Funnel */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="stage" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Project Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Project Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>Conversion Rate</TableHead>
                <TableHead>Appointments</TableHead>
                <TableHead>Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projectPerformance.map((project) => (
                <TableRow key={project.project}>
                  <TableCell className="font-medium">{project.project}</TableCell>
                  <TableCell>{project.leads}</TableCell>
                  <TableCell>{project.cpl}</TableCell>
                  <TableCell>{project.conversion}</TableCell>
                  <TableCell>{project.appointments}</TableCell>
                  <TableCell>{project.revenue}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
