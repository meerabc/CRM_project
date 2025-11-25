import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import AnalyticsFilters from "../components/AnalyticsFilters";
import OverviewTab from "../components/tabs/OverviewTab";
import PipelineTab from "../components/tabs/PipelineTab";
import LeadsTab from "../components/tabs/LeadsTab";
import ActivitiesTab from "../components/tabs/ActivitiesTab";
import { analyticsService } from "../services/analyticsService";
import { AnalyticsFilters as AnalyticsFiltersType, AnalyticsSummary } from "../types/analytics";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function UnitAnalyticsPage() {
  const { projectId, unitId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [filters, setFilters] = useState<AnalyticsFiltersType>(() => {
    const saved = analyticsService.loadFilters();
    return saved || { dateRange: { preset: "month" } };
  });
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock project/unit name lookup
  const projectName = projectId === "1" ? "Sunset Heights" : 
                      projectId === "2" ? "Marina Bay Residences" : 
                      projectId === "3" ? "Green Valley Estate" : "Unknown Project";
  const unitName = `Unit ${unitId}`;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const summary = await analyticsService.getAnalyticsSummary(filters, projectId, unitId);
        setData(summary);
      } catch (error) {
        console.error("Failed to load analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
    analyticsService.saveFilters(filters);
  }, [filters, projectId, unitId]);

  const handleFiltersChange = (newFilters: AnalyticsFiltersType) => {
    setFilters(newFilters);
  };

  return (
    <div className="space-y-6">
      {/* Header with Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <button 
            onClick={() => navigate("/analytics")}
            className="hover:text-foreground transition-colors"
          >
            Analytics
          </button>
          <span>/</span>
          <button 
            onClick={() => navigate("/analytics")}
            className="hover:text-foreground transition-colors"
          >
            Projects
          </button>
          <span>/</span>
          <button 
            onClick={() => navigate(`/analytics/projects/${projectId}`)}
            className="hover:text-foreground transition-colors"
          >
            {projectName}
          </button>
          <span>/</span>
          <span className="text-foreground">{unitName}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{unitName} Analytics</h1>
            <p className="text-muted-foreground mt-1">
              Performance insights for {projectName} - {unitName}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate(`/analytics/projects/${projectId}`)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Project
            </Button>
          </div>
        </div>
      </div>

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

      {/* Global Filters */}
      <AnalyticsFilters filters={filters} onChange={handleFiltersChange} />

      {/* Tabs */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : data ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <OverviewTab data={data} scopeType="unit" scopeName={unitName} />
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
        </Tabs>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Failed to load analytics data</p>
        </div>
      )}
    </div>
  );
}
