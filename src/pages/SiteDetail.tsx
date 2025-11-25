import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, Calendar, TrendingUp, AlertCircle, Clock, 
  LayoutDashboard, Hammer, DollarSign, FileText, ClipboardCheck,
  MoreVertical, Plus, Upload, AlertTriangle, MapPin, Hash, PackageCheck, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Site } from "@/types/site";
import { getSiteById } from "@/services/sitesService";
import { toast } from "sonner";
import { WorkPlanningTab } from "@/modules/projects/components/WorkPlanningTab";
import { ProjectEconomicsTab } from "@/modules/projects/components/ProjectEconomicsTab";
import { DocumentsComplianceTab } from "@/modules/projects/components/DocumentsComplianceTab";
import { SiteSupervisionTab } from "@/modules/projects/components/SiteSupervisionTab";
import { HandoverClosingTab } from "@/modules/projects/components/HandoverClosingTab";
import RenderRequestModal from "@/components/shared/RenderRequestModal";

export default function SiteDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [renderModalOpen, setRenderModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchSite(id);
    }
  }, [id]);

  const fetchSite = async (siteId: string) => {
    try {
      setLoading(true);
      const data = await getSiteById(siteId);
      if (!data) {
        toast.error("Site not found");
        navigate("/construction/sites");
        return;
      }
      setSite(data);
    } catch (error) {
      toast.error("Failed to load site details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: Site["status"]) => {
    const variants: Record<Site["status"], { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
      PLANNING: { variant: "secondary", label: "Planning" },
      IN_PROGRESS: { variant: "default", label: "In Progress" },
      ON_HOLD: { variant: "outline", label: "On Hold" },
      COMPLETED: { variant: "secondary", label: "Completed" },
      DELAYED: { variant: "destructive", label: "Delayed" },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getComplianceBadge = (status: Site["complianceStatus"]) => {
    const variants: Record<Site["complianceStatus"], { variant: "default" | "secondary" | "destructive"; label: string }> = {
      OK: { variant: "default", label: "Compliant" },
      WARNING: { variant: "secondary", label: "Minor Issues" },
      CRITICAL: { variant: "destructive", label: "Critical" },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading || !site) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const budgetVariance = ((site.actualSpend / site.budget) * 100).toFixed(1);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/construction/sites")}
          className="mt-1"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{site.projectName}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5" />
                  <span className="font-medium">{site.projectCode}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{site.address || site.projectName}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Started {formatDate(site.startDate)}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {getStatusBadge(site.status)}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Quick Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => toast.info("Feature coming soon")}>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Add Work Progress
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("Feature coming soon")}>
                    <DollarSign className="mr-2 h-4 w-4" />
                    Add Cost / Expense
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("Feature coming soon")}>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Document
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("Feature coming soon")}>
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Register Issue / Event
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRenderModalOpen(true)}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Request Render
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Supervised by</span>
            <Badge variant="outline" className="font-normal">
              {site.supervisorName}
            </Badge>
            <span className="text-sm text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">
              Target completion: {formatDate(site.endDate)}
            </span>
            {site.timelineVariance !== 0 && (
              <>
                <span className="text-sm text-muted-foreground">•</span>
                <Badge 
                  variant={site.timelineVariance > 0 ? "default" : "destructive"}
                  className="font-normal"
                >
                  {site.timelineVariance > 0 ? "+" : ""}{site.timelineVariance} days {site.timelineVariance > 0 ? "ahead" : "delayed"}
                </Badge>
              </>
            )}
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="dashboard" className="gap-2">
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="work-planning" className="gap-2">
            <Hammer className="h-4 w-4" />
            <span>Work Planning</span>
          </TabsTrigger>
          <TabsTrigger value="economics" className="gap-2">
            <DollarSign className="h-4 w-4" />
            <span>Economics</span>
          </TabsTrigger>
          <TabsTrigger value="documents" className="gap-2 relative">
            <FileText className="h-4 w-4" />
            <span>Documents</span>
            {site.missingDocuments && site.missingDocuments > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 text-xs flex items-center justify-center rounded-full">
                {site.missingDocuments}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="supervision" className="gap-2 relative">
            <ClipboardCheck className="h-4 w-4" />
            <span>Supervision</span>
            {site.openIssues && site.openIssues > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs flex items-center justify-center rounded-full">
                {site.openIssues}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="handover" className="gap-2">
            <PackageCheck className="h-4 w-4" />
            <span>Handover</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs">Work Progress</CardDescription>
                <CardTitle className="text-2xl font-bold mt-1">
                  {site.workProgress}%
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <Progress value={site.workProgress} className="h-3 mb-1" />
                <p className="text-xs text-muted-foreground mt-1">
                  {100 - site.workProgress}% remaining
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs">Budget Used</CardDescription>
                <CardTitle className="text-2xl font-bold mt-1">
                  {budgetVariance}%
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <Progress 
                  value={parseFloat(budgetVariance)} 
                  className="h-3 mb-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formatCurrency(site.actualSpend)} of {formatCurrency(site.budget)}
                </p>
              </CardContent>
            </Card>

            <Card className={`border-l-4 ${
              site.complianceStatus === "OK" ? "border-l-primary" :
              site.complianceStatus === "WARNING" ? "border-l-secondary" :
              "border-l-destructive"
            }`}>
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs">Compliance</CardDescription>
                <CardTitle className="text-lg font-bold mt-1">
                  {getComplianceBadge(site.complianceStatus)}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-xs text-muted-foreground">
                  All requirements monitored
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs">Upcoming Deadlines</CardDescription>
                <CardTitle className="text-2xl font-bold mt-1">
                  {site.upcomingDeadlines}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-xs text-muted-foreground">
                  Due in next 30 days
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Project Timeline
                </CardTitle>
                <CardDescription>Key milestones and progress tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Start Date</span>
                    <span className="text-sm font-medium">{formatDate(site.startDate)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Target End Date</span>
                    <span className="text-sm font-medium">{formatDate(site.endDate)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-muted-foreground">Timeline Status</span>
                    <Badge 
                      variant={site.timelineVariance >= 0 ? "default" : "destructive"}
                    >
                      {site.timelineVariance > 0 ? "+" : ""}{site.timelineVariance} days
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Economic Summary
                </CardTitle>
                <CardDescription>Financial performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Total Budget</span>
                    <span className="text-sm font-medium">{formatCurrency(site.budget)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Actual Spend</span>
                    <span className="text-sm font-medium">{formatCurrency(site.actualSpend)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Budget Used</span>
                    <Badge variant="secondary">{budgetVariance}%</Badge>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-muted-foreground">Burn Rate / Month</span>
                    <span className="text-sm font-medium">
                      {formatCurrency(site.burnRate || Math.round(site.actualSpend / 6))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-muted-foreground">Forecasted Completion</span>
                    <span className="text-sm font-medium text-primary">
                      {site.forecastedCompletion ? formatDate(site.forecastedCompletion) : formatDate(site.endDate)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="work-planning">
          <WorkPlanningTab />
        </TabsContent>

        <TabsContent value="economics">
          <ProjectEconomicsTab />
        </TabsContent>

        <TabsContent value="documents">
          <DocumentsComplianceTab />
        </TabsContent>

        <TabsContent value="supervision">
          <SiteSupervisionTab />
        </TabsContent>

        <TabsContent value="handover">
          <HandoverClosingTab />
        </TabsContent>
      </Tabs>

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext={`Construction Site: ${site.projectName || 'Site'}`}
      />
    </div>
  );
}
