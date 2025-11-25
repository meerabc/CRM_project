import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const funnels = [
  {
    name: "Property Launch Funnel",
    leadsEntered: 1248,
    conversionRate: "68.5%",
    dropOff: "31.5%",
    completionTime: "4.2 days",
    revenue: "€2.8M",
  },
  {
    name: "Basic Lead Funnel",
    leadsEntered: 892,
    conversionRate: "72.1%",
    dropOff: "27.9%",
    completionTime: "3.8 days",
    revenue: "€1.9M",
  },
  {
    name: "Premium Lead Funnel",
    leadsEntered: 486,
    conversionRate: "78.4%",
    dropOff: "21.6%",
    completionTime: "5.1 days",
    revenue: "€3.2M",
  },
  {
    name: "Retargeting Funnel",
    leadsEntered: 324,
    conversionRate: "64.8%",
    dropOff: "35.2%",
    completionTime: "3.2 days",
    revenue: "€0.8M",
  },
];

const funnelStepsData = [
  { step: "Landing Page", count: 1248, dropRate: 0 },
  { step: "Form Submit", count: 1092, dropRate: 12.5 },
  { step: "Email Confirm", count: 968, dropRate: 11.4 },
  { step: "AI Qualification", count: 856, dropRate: 11.6 },
  { step: "Appointment", count: 692, dropRate: 19.2 },
  { step: "Completed", count: 548, dropRate: 20.8 },
];

export default function FunnelsAnalyticsTab() {
  return (
    <div className="space-y-6">
      {/* Funnel Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {funnels.map((funnel) => (
          <Card key={funnel.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {funnel.name}
                <Badge variant={parseFloat(funnel.conversionRate) > 70 ? "default" : "secondary"}>
                  {funnel.conversionRate} conversion
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Leads Entered</p>
                  <p className="text-2xl font-bold">{funnel.leadsEntered}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Drop-off Rate</p>
                  <p className="text-2xl font-bold text-destructive">{funnel.dropOff}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Completion Time</p>
                  <p className="text-xl font-semibold">{funnel.completionTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Revenue Attribution</p>
                  <p className="text-xl font-semibold text-green-600">{funnel.revenue}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Step-by-step Funnel Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Funnel Step Analysis - Property Launch Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={funnelStepsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="step" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                formatter={(value, name) => {
                  if (name === "count") return [value, "Leads"];
                  if (name === "dropRate") return [`${value}%`, "Drop Rate"];
                  return value;
                }}
              />
              <Bar dataKey="count" fill="hsl(var(--primary))" name="Leads" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {funnelStepsData.map((step, index) => (
              index > 0 && (
                <div key={step.step} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm font-medium">{funnelStepsData[index - 1].step} → {step.step}</span>
                  <Badge variant={step.dropRate < 15 ? "default" : "destructive"}>
                    {step.dropRate}% drop-off
                  </Badge>
                </div>
              )
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
