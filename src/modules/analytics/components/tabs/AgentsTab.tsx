import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AnalyticsSummary } from "../../types/analytics";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Pie, PieChart, Cell } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface AgentsTabProps {
  data: AnalyticsSummary;
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

export default function AgentsTab({ data }: AgentsTabProps) {
  const leaderboardData = [...data.agentPerformance].sort((a, b) => b.totalValue - a.totalValue);

  const dealsByAgent = data.agentPerformance.map(a => ({
    name: a.agentName,
    deals: a.deals,
  }));

  return (
    <div className="space-y-6">
      {/* Agent Performance Table */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Agent Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead className="text-right">Opportunities</TableHead>
                <TableHead className="text-right">Conversion Rate</TableHead>
                <TableHead className="text-right">Total Value</TableHead>
                <TableHead className="text-right">Avg Time to Close</TableHead>
                <TableHead className="text-right">Activities</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.agentPerformance.map((agent) => {
                const initials = agent.agentName
                  .split(" ")
                  .map((n) => n[0])
                  .join("");

                return (
                  <TableRow key={agent.agentId} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{agent.agentName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{agent.deals}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={agent.conversion >= 70 ? "default" : "secondary"}>
                        {agent.conversion}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      ${(agent.totalValue / 1000000).toFixed(2)}M
                    </TableCell>
                    <TableCell className="text-right">{agent.avgTimeToClose} days</TableCell>
                    <TableCell className="text-right">{agent.activityCount}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Leaderboard */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Leaderboard by Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                totalValue: { label: "Total Value ($M)", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leaderboardData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="agentName" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, "Total Value"]}
                  />
                  <Bar dataKey="totalValue" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Deal Distribution */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Deal Distribution by Agent</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                deals: { label: "Deals", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dealsByAgent}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="deals"
                  >
                    {dealsByAgent.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
