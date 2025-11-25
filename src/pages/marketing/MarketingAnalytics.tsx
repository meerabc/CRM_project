import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from "@/modules/dashboard/components/KPICard";
import MarketingFilters from "@/modules/marketing/components/analytics/MarketingFilters";
import OverviewTab from "@/modules/marketing/components/analytics/tabs/OverviewTab";
import ChannelsTab from "@/modules/marketing/components/analytics/tabs/ChannelsTab";
import CampaignsTab from "@/modules/marketing/components/analytics/tabs/CampaignsTab";
import FunnelsAnalyticsTab from "@/modules/marketing/components/analytics/tabs/FunnelsAnalyticsTab";
import LandingPagesTab from "@/modules/marketing/components/analytics/tabs/LandingPagesTab";
import AIAgentsAnalyticsTab from "@/modules/marketing/components/analytics/tabs/AIAgentsAnalyticsTab";
import DemographicsTab from "@/modules/marketing/components/analytics/tabs/DemographicsTab";
import LeadsExplorerTab from "@/modules/marketing/components/analytics/tabs/LeadsExplorerTab";

export default function MarketingAnalytics() {
  const [filters, setFilters] = useState({
    dateRange: "30",
    projects: [],
    sources: [],
    campaigns: [],
    funnels: [],
    landingPages: [],
    aiAgents: [],
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Marketing Analytics</h1>
          <p className="text-muted-foreground">
            Track performance across channels, campaigns, funnels, landing pages and AI agents.
          </p>
        </div>
      </div>

      {/* Filters */}
      <MarketingFilters filters={filters} onChange={setFilters} />

      {/* Top-Level KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Leads"
          value="2,847"
          change="+18.2%"
          trend="up"
          icon="Users"
        />
        <KPICard
          title="Cost per Lead"
          value="€42.50"
          change="-12.5%"
          trend="down"
          icon="DollarSign"
        />
        <KPICard
          title="Total Spend"
          value="€121,047"
          change="+8.4%"
          trend="up"
          icon="Receipt"
        />
        <KPICard
          title="Conversion Rate"
          value="24.3%"
          change="+5.2%"
          trend="up"
          icon="TrendingUp"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Funnel Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">68.5%</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
              <span>+3.1%</span>
              <span className="text-muted-foreground">from last month</span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Appointments Booked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">342</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
              <span>+22.4%</span>
              <span className="text-muted-foreground">from last month</span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Email Open Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">42.8%</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
              <span>+1.9%</span>
              <span className="text-muted-foreground">from last month</span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Qualification Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">76.2%</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
              <span>+8.5%</span>
              <span className="text-muted-foreground">from last month</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="funnels">Funnels</TabsTrigger>
          <TabsTrigger value="landing">Landing Pages</TabsTrigger>
          <TabsTrigger value="ai-agents">AI Agents</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="leads">Leads Explorer</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="channels">
          <ChannelsTab />
        </TabsContent>

        <TabsContent value="campaigns">
          <CampaignsTab />
        </TabsContent>

        <TabsContent value="funnels">
          <FunnelsAnalyticsTab />
        </TabsContent>

        <TabsContent value="landing">
          <LandingPagesTab />
        </TabsContent>

        <TabsContent value="ai-agents">
          <AIAgentsAnalyticsTab />
        </TabsContent>

        <TabsContent value="demographics">
          <DemographicsTab />
        </TabsContent>

        <TabsContent value="leads">
          <LeadsExplorerTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
