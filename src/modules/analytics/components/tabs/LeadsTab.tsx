import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AnalyticsSummary } from "../../types/analytics";
import { Bar, BarChart, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Scatter, ScatterChart, ZAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface LeadsTabProps {
  data: AnalyticsSummary;
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))", "hsl(var(--primary))"];

export default function LeadsTab({ data }: LeadsTabProps) {
  const [utmView, setUtmView] = useState<"table" | "scatter">("table");
  
  const leadSourceData = Object.entries(data.leadSourceBreakdown).map(([source, stats]) => ({
    name: source,
    count: stats.count,
    conversion: stats.conversion,
    value: stats.value / 1000,
  }));

  const pieData = leadSourceData.map(d => ({ name: d.name, value: d.count }));

  // UTM data for granular analysis
  const utmData = data.utmData || [];
  const utmScatterData = utmData.map(utm => ({
    name: `${utm.source}/${utm.medium}`,
    duration: utm.avgSessionDuration,
    conversion: utm.conversionRate,
    leads: utm.leads,
  }));

  return (
    <div className="space-y-6">
      {/* Lead Source Table */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Lead Source Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source</TableHead>
                <TableHead className="text-right">Total Leads</TableHead>
                <TableHead className="text-right">Converted</TableHead>
                <TableHead className="text-right">Conversion Rate</TableHead>
                <TableHead className="text-right">Total Value</TableHead>
                <TableHead className="text-right">Avg Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leadSourceData.map((source) => {
                const converted = Math.round((source.count * source.conversion) / 100);
                const avgValue = source.value / source.count;
                
                return (
                  <TableRow key={source.name} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{source.name}</TableCell>
                    <TableCell className="text-right">{source.count}</TableCell>
                    <TableCell className="text-right">{converted}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={source.conversion >= 70 ? "default" : "secondary"}>
                        {source.conversion}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">${source.value.toFixed(0)}K</TableCell>
                    <TableCell className="text-right">${avgValue.toFixed(0)}K</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Lead Distribution Pie */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Lead Distribution by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Leads", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Conversion Rate by Source */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Conversion Rate by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                conversion: { label: "Conversion %", color: "hsl(var(--accent))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadSourceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="conversion" fill="hsl(var(--accent))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* UTM & Behavioral Analytics */}
      {utmData.length > 0 && (
        <>
          <Card className="shadow">
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-0 sm:items-center sm:justify-between">
                <CardTitle>Granular Lead Source Analysis (UTM)</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={utmView === "table" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setUtmView("table")}
                  >
                    Table View
                  </Button>
                  <Button
                    variant={utmView === "scatter" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setUtmView("scatter")}
                  >
                    Scatter Plot
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {utmView === "table" ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source / Medium</TableHead>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Landing Page</TableHead>
                      <TableHead className="text-right">Leads</TableHead>
                      <TableHead className="text-right">Conv Rate</TableHead>
                      <TableHead className="text-right">Avg Duration</TableHead>
                      <TableHead className="text-right">Pages/Session</TableHead>
                      <TableHead className="text-right">Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {utmData.map((utm, index) => (
                      <TableRow key={index} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-medium">
                          {utm.source} / {utm.medium}
                        </TableCell>
                        <TableCell>
                          <span className="text-xs bg-muted px-2 py-1 rounded">{utm.campaign}</span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{utm.landingPage}</TableCell>
                        <TableCell className="text-right">{utm.leads}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={utm.conversionRate >= 70 ? "default" : "secondary"}>
                            {utm.conversionRate.toFixed(1)}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{utm.avgSessionDuration.toFixed(1)}m</TableCell>
                        <TableCell className="text-right">{utm.pagesPerSession.toFixed(1)}</TableCell>
                        <TableCell className="text-right">${(utm.value / 1000).toFixed(0)}K</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <ChartContainer
                  config={{
                    duration: { label: "Session Duration (min)", color: "hsl(var(--chart-1))" },
                    conversion: { label: "Conversion Rate (%)", color: "hsl(var(--chart-2))" },
                  }}
                  className="xl:h-[300px] h-[250px] w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        type="number" 
                        dataKey="duration" 
                        name="Avg Session Duration" 
                        stroke="hsl(var(--muted-foreground))"
                        label={{ value: "Avg Session Duration (min)", position: "bottom" }}
                      />
                      <YAxis 
                        type="number" 
                        dataKey="conversion" 
                        name="Conversion Rate" 
                        stroke="hsl(var(--muted-foreground))"
                        label={{ value: "Conversion Rate (%)", angle: -90, position: "left" }}
                      />
                      <ZAxis type="number" dataKey="leads" range={[50, 400]} name="Leads" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Scatter data={utmScatterData} fill="hsl(var(--primary))" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}