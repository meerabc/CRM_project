import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Bot, Phone } from "lucide-react";

const agentMetrics = [
  {
    name: "Residenza Verde - Voice Agent",
    type: "Voice",
    conversations: 486,
    qualified: 368,
    qualificationRate: "75.7%",
    appointments: 142,
    missedCalls: 24,
    satisfaction: "4.6/5",
    project: "Residenza Verde",
    funnel: "Property Launch Funnel",
  },
  {
    name: "General Inquiry - Chat Agent",
    type: "Chat",
    conversations: 892,
    qualified: 685,
    qualificationRate: "76.8%",
    appointments: 248,
    missedCalls: 0,
    satisfaction: "4.4/5",
    project: "Multiple",
    funnel: "Basic Lead Funnel",
  },
  {
    name: "Torre Marina - Voice Agent",
    type: "Voice",
    conversations: 392,
    qualified: 298,
    qualificationRate: "76.0%",
    appointments: 118,
    missedCalls: 18,
    satisfaction: "4.5/5",
    project: "Torre Marina",
    funnel: "Property Launch Funnel",
  },
  {
    name: "Vista Lago Support - Chat Agent",
    type: "Chat",
    conversations: 624,
    qualified: 468,
    qualificationRate: "75.0%",
    appointments: 156,
    missedCalls: 0,
    satisfaction: "4.7/5",
    project: "Vista Lago",
    funnel: "Premium Lead Funnel",
  },
];

const intentData = [
  { name: "Property Info", value: 42, color: "#3b82f6" },
  { name: "Pricing", value: 28, color: "#10b981" },
  { name: "Appointment", value: 18, color: "#f59e0b" },
  { name: "Location", value: 8, color: "#8b5cf6" },
  { name: "Other", value: 4, color: "#6b7280" },
];

export default function AIAgentsAnalyticsTab() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Conversations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,394</div>
            <p className="text-xs text-green-600 mt-1">+18.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Qualified Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,819</div>
            <p className="text-xs text-green-600 mt-1">76.0% qualification rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Appointments Booked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">664</div>
            <p className="text-xs text-green-600 mt-1">+24.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. Satisfaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6/5</div>
            <p className="text-xs text-green-600 mt-1">+0.2 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Intent Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Conversation Intent Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={intentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {intentData.map((entry, index) => (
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

        {/* Missed Calls */}
        <Card>
          <CardHeader>
            <CardTitle>Voice Agent Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Missed Calls</p>
              <div className="text-3xl font-bold text-destructive">42</div>
              <p className="text-xs text-muted-foreground mt-1">4.8% of total voice attempts</p>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-2">Voice Agents Active</p>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">2</span>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-2">Chat Agents Active</p>
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">2</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>AI Agent Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Conversations</TableHead>
                <TableHead>Qualification %</TableHead>
                <TableHead>Appointments</TableHead>
                <TableHead>Satisfaction</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Funnel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agentMetrics.map((agent) => (
                <TableRow key={agent.name}>
                  <TableCell className="font-medium">{agent.name}</TableCell>
                  <TableCell>
                    <Badge variant={agent.type === "Voice" ? "default" : "secondary"}>
                      {agent.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{agent.conversations}</TableCell>
                  <TableCell>
                    <Badge variant={parseFloat(agent.qualificationRate) > 75 ? "default" : "secondary"}>
                      {agent.qualificationRate}
                    </Badge>
                  </TableCell>
                  <TableCell>{agent.appointments}</TableCell>
                  <TableCell>{agent.satisfaction}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{agent.project}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{agent.funnel}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
