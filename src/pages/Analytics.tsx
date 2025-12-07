import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AnalyticsFilters from "@/modules/analytics/components/AnalyticsFilters";
import OverviewTab from "@/modules/analytics/components/tabs/OverviewTab";
import ProjectsTab from "@/modules/analytics/components/tabs/ProjectsTab";
import PipelineTab from "@/modules/analytics/components/tabs/PipelineTab";
import LeadsTab from "@/modules/analytics/components/tabs/LeadsTab";
import ActivitiesTab from "@/modules/analytics/components/tabs/ActivitiesTab";
import AgentsTab from "@/modules/analytics/components/tabs/AgentsTab";
import { analyticsService } from "@/modules/analytics/services/analyticsService";
import { AnalyticsFilters as AnalyticsFiltersType, AnalyticsSummary } from "@/modules/analytics/types/analytics";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filters, setFilters] = useState<AnalyticsFiltersType>(() => {
    const saved = analyticsService.loadFilters();
    return saved || { dateRange: { preset: "month" } };
  });
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const summary = await analyticsService.getAnalyticsSummary(filters);
        setData(summary);
      } catch (error) {
        console.error("Failed to load analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
    analyticsService.saveFilters(filters);
  }, [filters]);

  const handleFiltersChange = (newFilters: AnalyticsFiltersType) => {
    setFilters(newFilters);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Comprehensive performance insights and metrics
        </p>
      </div>

      {/* Global Filters */}
      <AnalyticsFilters filters={filters} onChange={handleFiltersChange} />

      {/* Demo Data Badge */}
      <Card className="bg-muted/30 border-primary/20">
        <CardContent className="py-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-background">Demo Data</Badge>
            <span className="text-sm text-muted-foreground">
              Displaying example analytics for visualization purposes
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : data ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Mobile Dropdown - visible on screens < 640px (sm) */}
          <div className="block sm:hidden">
            <Select value={activeTab} onValueChange={setActiveTab}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Overview</SelectItem>
                <SelectItem value="projects">Projects</SelectItem>
                <SelectItem value="pipeline">Pipeline</SelectItem>
                <SelectItem value="leads">Leads & Sources</SelectItem>
                <SelectItem value="activities">Activities</SelectItem>
                <SelectItem value="agents">Agents</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Tabs - visible on screens >= 640px (sm) */}
          <TabsList className="hidden sm:grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="leads">Leads & Sources</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="agents">Agents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <OverviewTab data={data} />
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <ProjectsTab data={data} />
          </TabsContent>

          <TabsContent value="pipeline" className="space-y-6">
            <PipelineTab data={data} />
          </TabsContent>

          <TabsContent value="leads" className="space-y-6">
            <LeadsTab data={data} />
          </TabsContent>

          <TabsContent value="activities" className="space-y-6">
            <ActivitiesTab data={data} />
          </TabsContent>

          <TabsContent value="agents" className="space-y-6">
            <AgentsTab data={data} />
          </TabsContent>
        </Tabs>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Failed to load analytics data</p>
        </div>
      )}
    </div>
  );
}
