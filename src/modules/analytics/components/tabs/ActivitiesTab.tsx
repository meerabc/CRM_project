import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AnalyticsSummary } from "../../types/analytics";
import { Phone, Mail, Calendar, CheckSquare } from "lucide-react";
import { Line, LineChart, Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface ActivitiesTabProps {
  data: AnalyticsSummary;
}

export default function ActivitiesTab({ data }: ActivitiesTabProps) {
  const totalActivities = data.activityTrends.reduce((sum, day) => 
    sum + day.calls + day.emails + day.visits + day.tasks, 0
  );
  
  const avgPerOpp = (totalActivities / data.opportunitiesInProgress).toFixed(1);
  
  const activityTypeData = [
    { type: "Calls", count: data.activityTrends.reduce((sum, d) => sum + d.calls, 0), icon: Phone },
    { type: "Emails", count: data.activityTrends.reduce((sum, d) => sum + d.emails, 0), icon: Mail },
    { type: "Visits", count: data.activityTrends.reduce((sum, d) => sum + d.visits, 0), icon: Calendar },
    { type: "Tasks", count: data.activityTrends.reduce((sum, d) => sum + d.tasks, 0), icon: CheckSquare },
  ];

  // Mock user performance
  const userActivity = data.agentPerformance.map(agent => ({
    name: agent.agentName,
    activities: agent.activityCount,
  }));

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalActivities}</div>
          </CardContent>
        </Card>

        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg per Opportunity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgPerOpp}</div>
          </CardContent>
        </Card>

        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.avgLeadResponseTime}h</div>
          </CardContent>
        </Card>

        <Card className="shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Most Active User
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">{data.agentPerformance[0]?.agentName}</div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Type Breakdown */}
      <Card className="shadow">
        <CardHeader>
          <CardTitle>Activities by Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {activityTypeData.map((activity) => (
              <div key={activity.type} className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <div className="p-2 rounded-lg bg-primary/10">
                  <activity.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{activity.type}</p>
                  <p className="text-2xl font-bold">{activity.count}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Activity Trend */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Activity Trend (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                calls: { label: "Calls", color: "hsl(var(--chart-1))" },
                emails: { label: "Emails", color: "hsl(var(--chart-2))" },
                visits: { label: "Visits", color: "hsl(var(--chart-3))" },
                tasks: { label: "Tasks", color: "hsl(var(--chart-4))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.activityTrends.slice(-14)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line type="monotone" dataKey="calls" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="emails" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="visits" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                  <Line type="monotone" dataKey="tasks" stroke="hsl(var(--chart-4))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Activities per User */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Activities per Agent</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                activities: { label: "Activities", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="activities" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
