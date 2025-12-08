import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Project } from "@/types/project";
import { UnitItem, ProjectPipelineSummary, UnitsStatusSummary } from "@/types/unit";
import { projectService } from "@/services/projectService";
import { unitsService } from "@/services/unitsService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import ProjectCharts from "@/modules/projects/components/ProjectCharts";
import UnitsTable from "@/modules/projects/components/UnitsTable";
import ProjectMediaSection from "@/modules/projects/components/ProjectMediaSection";
import { MapPin, User, Calendar, DollarSign, Home, TrendingUp, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import RenderRequestModal from "@/components/shared/RenderRequestModal";

export default function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [units, setUnits] = useState<UnitItem[]>([]);
  const [pipelineSummary, setPipelineSummary] = useState<ProjectPipelineSummary | null>(null);
  const [unitsStatusSummary, setUnitsStatusSummary] = useState<UnitsStatusSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderModalOpen, setRenderModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      if (!projectId) return;

      try {
        setLoading(true);
        const [projectData, unitsData, pipelineData, statusData] = await Promise.all([
          projectService.getProjectById(projectId),
          unitsService.listUnits(projectId),
          projectService.getProjectPipelineSummary(projectId),
          projectService.getUnitsStatusSummary(projectId),
        ]);

        if (!projectData) {
          toast({
            title: "Error",
            description: "Project not found",
            variant: "destructive",
          });
          return;
        }

        setProject(projectData);
        setUnits(unitsData);
        setPipelineSummary(pipelineData);
        setUnitsStatusSummary(statusData);
      } catch (error) {
        console.error("Failed to fetch project details:", error);
        toast({
          title: "Error",
          description: "Failed to load project details",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId, toast]);

  const getStatusVariant = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      planning: "secondary",
      active: "default",
      "on-hold": "outline",
      completed: "default",
      cancelled: "destructive",
    };
    return variants[status] || "default";
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-96" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-[500px]" />
            <Skeleton className="h-[400px]" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-[350px]" />
            <Skeleton className="h-[350px]" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Project not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <BreadcrumbNav
        items={[
          { label: "Projects", href: "/projects" },
          { label: project.name, href: `/projects/${projectId}/details` },
        ]}
      />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{project.name}</h1>
          <div className="mt-2">
            <Badge variant={getStatusVariant(project.status)}>
              {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace("-", " ")}
            </Badge>
          </div>
        </div>
        <Button className='self-end sm:self-auto' onClick={() => setRenderModalOpen(true)}>
          <Sparkles className="h-4 w-4 mr-2" />
          Request Render
        </Button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Project Overview */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{project.location}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Project Manager</p>
                    <p className="font-medium">{project.manager}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Start Date</p>
                    <p className="font-medium">{formatDate(project.startDate)}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">End Date</p>
                    <p className="font-medium">{formatDate(project.endDate)}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Budget</p>
                    <p className="font-medium">{formatCurrency(project.budget)}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Home className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Units</p>
                    <p className="font-medium">{project.units}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Completion</span>
                  </div>
                  <span className="font-medium">{project.completion}%</span>
                </div>
                <Progress value={project.completion} />
              </div>

              {project.description && (
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-foreground">{project.description}</p>
                </div>
              )}

              <div className="pt-4 border-t grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Created</p>
                  <p className="font-medium">{formatDate(project.createdAt)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Updated</p>
                  <p className="font-medium">{formatDate(project.updatedAt)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Visual Media Section */}
          <ProjectMediaSection projectId={projectId!} media={project.media} />

          {/* Units Table */}
          <Card>
            <CardHeader>
              <CardTitle>Units ({units.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <UnitsTable units={units} projectId={projectId!} />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Charts */}
        <div className="space-y-6">
          {pipelineSummary && unitsStatusSummary && (
            <ProjectCharts
              pipelineSummary={pipelineSummary}
              unitsStatusSummary={unitsStatusSummary}
            />
          )}
        </div>
      </div>

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext={`Project: ${project.name}`}
      />
    </div>
  );
}
