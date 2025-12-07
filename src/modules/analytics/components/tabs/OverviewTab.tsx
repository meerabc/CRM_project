import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsSummary } from "../../types/analytics";
import { DollarSign, Building2, Users, TrendingUp, Target, CheckCircle, Clock } from "lucide-react";
import { Line, LineChart, Pie, PieChart, Cell, Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

interface OverviewTabProps {
  data: AnalyticsSummary;
  scopeType?: "project" | "unit";
  scopeName?: string;
}

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--secondary))", "hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"];

export default function OverviewTab({ data, scopeType, scopeName }: OverviewTabProps) {
  const kpis = [
    { label: "Total Revenue Potential", value: `$${(data.totalRevenue / 1000000).toFixed(1)}M`, icon: DollarSign, color: "text-primary" },
    { label: "Total Units", value: data.totalUnits, icon: Building2, color: "text-accent" },
    { label: "Active Clients", value: data.activeClients, icon: Users, color: "text-secondary" },
    { label: "Opportunities in Progress", value: data.opportunitiesInProgress, icon: TrendingUp, color: "text-chart-1" },
    { label: "Conversion Rate", value: `${data.conversionRate}%`, icon: Target, color: "text-chart-2" },
    { label: "Projects Completed", value: data.projectsCompleted, icon: CheckCircle, color: "text-chart-3" },
    { label: "Avg Lead Response Time", value: `${data.avgLeadResponseTime}h`, icon: Clock, color: "text-chart-4" },
  ];

  const leadSourceData = Object.entries(data.leadSourceBreakdown).map(([source, stats]) => ({
    name: source,
    value: stats.count,
    conversion: stats.conversion,
  }));

  const funnelData = Object.entries(data.opportunitiesByStage).map(([stage, stats]) => ({
    stage,
    count: stats.count,
    value: stats.value / 1000,
  }));

  const channelMixData = data.channelMix || [];
  const topCampaigns = data.metaAds?.campaignBreakdown || [];
  const topLandingPages = data.ga4?.topLandingPages || [];

  return (
    <div className="space-y-6">
      {/* Scope Header */}
      {scopeType && scopeName && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <p className="text-sm text-muted-foreground">
              Showing analytics for <span className="font-semibold text-foreground">{scopeName}</span>
            </p>
          </CardContent>
        </Card>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="shadow hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.label}
              </CardTitle>
              <div className="p-2 rounded-lg bg-primary/10">
                <kpi.icon className={cn("h-4 w-4", kpi.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Weekly Trends */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Opportunities Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                created: { label: "Created", color: "hsl(var(--chart-1))" },
                won: { label: "Won", color: "hsl(var(--chart-2))" },
                lost: { label: "Lost", color: "hsl(var(--chart-3))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.weeklyTrends} >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line type="monotone" dataKey="created" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="won" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="lost" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Lead Source Pie */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Lead Source Breakdown</CardTitle>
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
                    data={leadSourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="value"
                  >
                    {leadSourceData.map((entry, index) => (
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

      {/* Charts Row 2 */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
        {/* Funnel Chart */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Pipeline Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: { label: "Count", color: "hsl(var(--primary))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="stage" type="category" stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Project Performance */}
        <Card className="shadow">
          <CardHeader>
            <CardTitle>Conversions per Project</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                conversionRate: { label: "Conversion %", color: "hsl(var(--accent))" },
              }}
              className="xl:h-[300px] h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.projectPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="projectName" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="conversionRate" fill="hsl(var(--accent))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Acquisition & Spend Section */}
      {!scopeType && data.metaAds && data.ga4 && (
        <>
          <Card className="shadow">
            <CardHeader>
              <CardTitle>Acquisition & Marketing Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Marketing KPIs */}
              <div className="grid gap-4 md:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Spend</p>
                  <p className="text-2xl font-bold">${data.metaAds.spend.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Conversions</p>
                  <p className="text-2xl font-bold">{data.metaAds.conversions}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CPA</p>
                  <p className="text-2xl font-bold">${data.metaAds.cpa.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ROAS</p>
                  <p className="text-2xl font-bold">{data.metaAds.roas.toFixed(2)}x</p>
                </div>
              </div>

              {/* GA4 Metrics */}
              <div className="grid gap-4 md:grid-cols-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Sessions</p>
                  <p className="text-2xl font-bold">{data.ga4.sessions.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Users</p>
                  <p className="text-2xl font-bold">{data.ga4.users.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bounce Rate</p>
                  <p className="text-2xl font-bold">{data.ga4.bounceRate.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Duration</p>
                  <p className="text-2xl font-bold">{data.ga4.avgSessionDuration.toFixed(1)}m</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts Row 3: Marketing Analytics */}
          <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
            {/* Channel Mix */}
            <Card className="shadow">
              <CardHeader>
                <CardTitle>Spend vs Conversions by Channel</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    spend: { label: "Spend ($)", color: "hsl(var(--chart-1))" },
                    conversions: { label: "Conversions", color: "hsl(var(--chart-2))" },
                  }}
                  className="xl:h-[300px] h-[250px] w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={channelMixData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="channel" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="spend" fill="hsl(var(--chart-1))" />
                      <Bar dataKey="conversions" fill="hsl(var(--chart-2))" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Channel Mix Pie */}
            <Card className="shadow">
              <CardHeader>
                <CardTitle>Channel Mix</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    value: { label: "Value", color: "hsl(var(--primary))" },
                  }}
                  className="xl:h-[300px] h-[250px] w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={channelMixData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ channel, percent }) => `${channel} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="hsl(var(--primary))"
                        dataKey="value"
                      >
                        {channelMixData.map((entry, index) => (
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

          {/* Top Campaigns & Landing Pages Tables */}
          <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
            {/* Top Campaigns */}
            <Card className="shadow">
              <CardHeader>
                <CardTitle>Top Meta Ads Campaigns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topCampaigns.map((campaign, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{campaign.campaign}</p>
                        <p className="text-xs text-muted-foreground">
                          {campaign.conversions} conversions • ${campaign.spend} spend
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{campaign.roas.toFixed(1)}x ROAS</p>
                        <p className="text-xs text-muted-foreground">${campaign.cpa.toFixed(0)} CPA</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Landing Pages */}
            <Card className="shadow">
              <CardHeader>
                <CardTitle>Top Landing Pages (GA4)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topLandingPages.map((page, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{page.path}</p>
                        <p className="text-xs text-muted-foreground">
                          {page.sessions.toLocaleString()} sessions
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{page.conversionRate.toFixed(1)}%</p>
                        <p className="text-xs text-muted-foreground">conv. rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
