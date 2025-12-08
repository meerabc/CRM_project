import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AnalyticsSummary } from "../../types/analytics";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useNavigate } from "react-router-dom";

interface ProjectsTabProps {
  data: AnalyticsSummary;
}

export default function ProjectsTab({ data }: ProjectsTabProps) {
  const navigate = useNavigate();
  
  const conversionData = data.projectPerformance.map(p => ({
    name: p.projectName,
    conversion: p.conversionRate,
  }));

  const unitsData = data.projectPerformance.map(p => ({
    name: p.projectName,
    sold: p.unitsSold,
    available: p.unitsTotal - p.unitsSold,
  }));

  return (
    <div className="space-y-6">
      {/* Project Table */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Project Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead>Units Sold / Total</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Conversion Rate</TableHead>
                <TableHead>Avg Days to Close</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.projectPerformance.map((project) => (
                <TableRow 
                  key={project.projectId} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => navigate(`/analytics/projects/${project.projectId}`)}
                >
                  <TableCell className="font-medium">{project.projectName}</TableCell>
                  <TableCell>
                    {project.unitsSold} / {project.unitsTotal}
                    <span className="text-xs text-muted-foreground ml-2">
                      ({Math.round((project.unitsSold / project.unitsTotal) * 100)}%)
                    </span>
                  </TableCell>
                  <TableCell>${(project.totalValue / 1000000).toFixed(2)}M</TableCell>
                  <TableCell>
                    <Badge variant={project.conversionRate >= 70 ? "default" : "secondary"}>
                      {project.conversionRate}%
                    </Badge>
                  </TableCell>
                  <TableCell>{project.avgDaysToClose} days</TableCell>
                  <TableCell>
                    <Badge variant="outline">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Conversion Rate Chart */}
        <Card className="shadow min-w-0">
          <CardHeader>
            <CardTitle>Conversion Rate by Project</CardTitle>
          </CardHeader>
          <CardContent className='min-w-0'>
            <ChartContainer
              config={{
                conversion: { label: "Conversion %", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="conversion" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Units Sold vs Available */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Units: Sold vs Available</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                sold: { label: "Sold", color: "hsl(var(--chart-2))" },
                available: { label: "Available", color: "hsl(var(--chart-3))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={unitsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="sold" stackId="a" fill="hsl(var(--chart-2))" />
                  <Bar dataKey="available" stackId="a" fill="hsl(var(--chart-3))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
