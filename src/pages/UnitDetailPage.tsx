import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { UnitDetail } from "@/types/unit";
import { unitsService } from "@/services/unitsService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import { Button } from "@/components/ui/button";
import { Home, DollarSign, User, TrendingUp, Layers, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import RenderRequestModal from "@/components/shared/RenderRequestModal";

export default function UnitDetailPage() {
  const { projectId, unitId } = useParams<{ projectId: string; unitId: string }>();
  const [unit, setUnit] = useState<UnitDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderModalOpen, setRenderModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      if (!projectId || !unitId) return;

      try {
        setLoading(true);
        const unitData = await unitsService.getUnitDetail(projectId, unitId);

        if (!unitData) {
          toast({
            title: "Error",
            description: "Unit not found",
            variant: "destructive",
          });
          return;
        }

        setUnit(unitData);
      } catch (error) {
        console.error("Failed to fetch unit details:", error);
        toast({
          title: "Error",
          description: "Failed to load unit details",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId, unitId, toast]);

  const getStatusVariant = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      available: "default",
      reserved: "secondary",
      sold: "destructive",
    };
    return variants[status] || "default";
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-96" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-[600px]" />
          </div>
          <div>
            <Skeleton className="h-[400px]" />
          </div>
        </div>
      </div>
    );
  }

  if (!unit) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Unit not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <BreadcrumbNav
        items={[
          { label: "Projects", href: "/projects" },
          { label: unit.projectName, href: `/projects/${projectId}/details` },
          { label: unit.code, href: `/projects/${projectId}/units/${unitId}` },
        ]}
      />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Unit {unit.code}</h1>
          <p className="text-muted-foreground mt-1">{unit.projectName}</p>
          <div className="mt-2">
            <Badge variant={getStatusVariant(unit.status)}>
              {unit.status.charAt(0).toUpperCase() + unit.status.slice(1)}
            </Badge>
          </div>
        </div>
        <Button onClick={() => setRenderModalOpen(true)}>
          <Sparkles className="h-4 w-4 mr-2" />
          Request Render
        </Button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Unit Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Unit Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Unit Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <Home className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Unit Code</p>
                    <p className="font-medium">{unit.code}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Layers className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Floor</p>
                    <p className="font-medium">{unit.floor}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Home className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Surface</p>
                    <p className="font-medium">{unit.surface} m²</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="font-medium">{formatCurrency(unit.price)}</p>
                  </div>
                </div>

                {unit.clientName && (
                  <div className="flex items-start space-x-3 md:col-span-2">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Client</p>
                      <p className="font-medium">{unit.clientName}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Current Stage</span>
                  </div>
                  <Badge variant="outline">
                    {unit.currentStage.charAt(0).toUpperCase() + unit.currentStage.slice(1)}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Sales Progress</span>
                  </div>
                  <span className="font-medium">{unit.progressPct}%</span>
                </div>
                <Progress value={unit.progressPct} />
              </div>
            </CardContent>
          </Card>

          {/* Client Configuration Area */}
          <Card>
            <CardHeader>
              <CardTitle>Client Configurations</CardTitle>
            </CardHeader>
            <CardContent>
              {unit.configurations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {unit.configurations.map((config, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:border-primary transition-colors"
                    >
                      <div className="flex items-start space-x-3">
                        {config.thumbnailUrl && (
                          <img
                            src={config.thumbnailUrl}
                            alt={config.optionLabel}
                            className="w-16 h-16 rounded object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-medium text-muted-foreground">
                            {config.group}
                          </p>
                          <p className="font-medium text-foreground">{config.optionLabel}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Pending client selection</p>
                  <p className="text-sm mt-1">No configurations chosen yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Pipeline Stages */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Sales Pipeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["contact", "visit", "offer", "contract", "closed"].map((stage, index) => {
                  const isActive = unit.currentStage === stage;
                  const isPassed =
                    ["contact", "visit", "offer", "contract", "closed"].indexOf(unit.currentStage) >
                    index;

                  return (
                    <div
                      key={stage}
                      className={`p-3 rounded-lg border ${
                        isActive
                          ? "border-primary bg-primary/5"
                          : isPassed
                          ? "border-muted bg-muted/30"
                          : "border-muted"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-medium ${
                            isActive ? "text-primary" : isPassed ? "text-muted-foreground" : ""
                          }`}
                        >
                          {stage.charAt(0).toUpperCase() + stage.slice(1)}
                        </span>
                        {(isActive || isPassed) && (
                          <Badge variant={isActive ? "default" : "secondary"} className="text-xs">
                            {isActive ? "Current" : "Completed"}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext={`Unit ${unit.code} - ${unit.projectName}`}
      />
    </div>
  );
}
