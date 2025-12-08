import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AnalyticsSummary } from "../../types/analytics";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Cell, Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface PipelineTabProps {
  data: AnalyticsSummary;
}

const FUNNEL_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--primary))",
];

export default function PipelineTab({ data }: PipelineTabProps) {
  const [stageView, setStageView] = useState<"project" | "source">("project");

  // Prepare data for stage details pie chart
  const stageDetailData = data.stageByProject && stageView === "project"
    ? data.stageByProject.flatMap(stage => 
        stage.projectBreakdown.map(project => ({
          name: project.projectName,
          value: project.count,
        }))
      )
    : Object.entries(data.leadSourceBreakdown).map(([source, stats]) => ({
        name: source,
        value: stats.count,
      }));

  return (       
    <div className="space-y-6">
      {/* Funnel Visualization */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Pipeline Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: { label: "Opportunities", color: "hsl(var(--primary))" },
              value: { label: "Value ($K)", color: "hsl(var(--accent))" },
            }}
            className="xl:h-[300px] h-[250px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.pipelineFunnel} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="stage" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {data.pipelineFunnel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index % FUNNEL_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Stage Details Table */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Stage Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stage</TableHead>
                <TableHead className="text-right">Opportunities</TableHead>
                <TableHead className="text-right">Total Amount</TableHead>
                <TableHead className="text-right">Weighted Amount</TableHead>
                <TableHead className="text-right">Avg Days in Stage</TableHead>
                <TableHead className="text-right">Conversion to Next</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.pipelineFunnel.map((stage, index) => {
                const nextStage = data.pipelineFunnel[index + 1];
                const conversionRate = nextStage 
                  ? Math.round((nextStage.count / stage.count) * 100)
                  : 0;
                
                return (
                  <TableRow key={stage.stage} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{stage.stage}</TableCell>
                    <TableCell className="text-right">{stage.count}</TableCell>
                    <TableCell className="text-right">${(stage.value / 1000).toFixed(0)}K</TableCell>
                    <TableCell className="text-right">
                      ${((stage.value * 0.7) / 1000).toFixed(0)}K
                    </TableCell>
                    <TableCell className="text-right">{stage.avgDaysInStage} days</TableCell>
                    <TableCell className="text-right">
                      {stage.stage !== "Won" ? `${conversionRate}%` : "-"}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Stage Details Section */}
      <Card className="shadow">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-0 sm:items-center sm:justify-between">
            <CardTitle>Stage Details</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={stageView === "project" ? "default" : "outline"}
                size="sm"
                onClick={() => setStageView("project")}
              >
                By Project
              </Button>
              <Button
                variant={stageView === "source" ? "default" : "outline"}
                size="sm"
                onClick={() => setStageView("source")}
              >
                By Lead Source
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: { label: "Count", color: "hsl(var(--primary))" },
            }}
            className="xl:h-[300px] h-[250px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stageDetailData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {stageDetailData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index % FUNNEL_COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pipeline Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(data.pipelineFunnel.reduce((sum, s) => sum + s.value, 0) / 1000000).toFixed(2)}M
            </div>
          </CardContent>
        </Card>

        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Weighted Pipeline Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(data.pipelineFunnel.reduce((sum, s) => sum + s.value * 0.7, 0) / 1000000).toFixed(2)}M
            </div>
          </CardContent>
        </Card>

        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Deal Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(data.pipelineFunnel.reduce((sum, s) => sum + s.value, 0) / 
                data.pipelineFunnel.reduce((sum, s) => sum + s.count, 0) / 1000).toFixed(0)}K
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
