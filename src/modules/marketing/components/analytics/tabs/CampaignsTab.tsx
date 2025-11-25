import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const campaigns = [
  {
    name: "Spring Launch - Residenza Verde",
    channel: "Google Ads",
    objective: "Lead Generation",
    spend: "€12,450",
    leads: 142,
    cpl: "€87.68",
    conversion: "28.4%",
    funnel: "Property Launch Funnel",
    project: "Residenza Verde",
  },
  {
    name: "Torre Marina - Property Showcase",
    channel: "Meta Ads",
    objective: "Awareness + Lead Gen",
    spend: "€10,280",
    leads: 118,
    cpl: "€87.12",
    conversion: "24.6%",
    funnel: "Basic Lead Funnel",
    project: "Torre Marina",
  },
  {
    name: "Vista Lago - Lakefront Living",
    channel: "Google Ads",
    objective: "Lead Generation",
    spend: "€9,840",
    leads: 95,
    cpl: "€103.58",
    conversion: "22.1%",
    funnel: "Property Launch Funnel",
    project: "Vista Lago",
  },
  {
    name: "LinkedIn Professional - Parco Città",
    channel: "LinkedIn Ads",
    objective: "B2B Lead Gen",
    spend: "€8,920",
    leads: 71,
    cpl: "€125.63",
    conversion: "31.2%",
    funnel: "Premium Lead Funnel",
    project: "Parco Città",
  },
  {
    name: "Retargeting - Multi-Project",
    channel: "Meta Ads",
    objective: "Retargeting",
    spend: "€7,650",
    leads: 89,
    cpl: "€85.96",
    conversion: "26.8%",
    funnel: "Retargeting Funnel",
    project: "Multiple",
  },
];

const trendData = [
  { week: "Week 1", spend: 8420, leads: 98, cpl: 85.9 },
  { week: "Week 2", spend: 9850, leads: 112, cpl: 87.9 },
  { week: "Week 3", spend: 11240, leads: 128, cpl: 87.8 },
  { week: "Week 4", spend: 12680, leads: 145, cpl: 87.4 },
];

export default function CampaignsTab() {
  return (
    <div className="space-y-6">
      {/* Campaign Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign Name</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Objective</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>Conversion %</TableHead>
                <TableHead>Funnel</TableHead>
                <TableHead>Project</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.name}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{campaign.channel}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{campaign.objective}</TableCell>
                  <TableCell>{campaign.spend}</TableCell>
                  <TableCell>{campaign.leads}</TableCell>
                  <TableCell>{campaign.cpl}</TableCell>
                  <TableCell>
                    <Badge variant={parseFloat(campaign.conversion) > 25 ? "default" : "secondary"}>
                      {campaign.conversion}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{campaign.funnel}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{campaign.project}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Campaign Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Spend & Leads Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                />
                <Legend />
                <Line type="monotone" dataKey="spend" stroke="#ef4444" strokeWidth={2} name="Spend (€)" />
                <Line type="monotone" dataKey="leads" stroke="hsl(var(--primary))" strokeWidth={2} name="Leads" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost per Lead Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                />
                <Legend />
                <Line type="monotone" dataKey="cpl" stroke="#10b981" strokeWidth={2} name="CPL (€)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
