import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Home, DollarSign, User, TrendingUp, Layers, Loader2 } from "lucide-react";
import { UnitDetail, PipelineStageType } from "@/types/unit";
import { unitsService } from "@/services/unitsService";
import { ActionsTab } from "@/modules/shared/components/ActionsTab";
import { unitStageActions } from "@/types/activity";
import { toast } from "@/hooks/use-toast";

interface UnitDetailsDrawerProps {
  projectId: string | null;
  unitId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UnitDetailsDrawer({
  projectId,
  unitId,
  open,
  onOpenChange,
}: UnitDetailsDrawerProps) {
  const [unit, setUnit] = useState<UnitDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (projectId && unitId && open) {
      loadUnit();
    }
  }, [projectId, unitId, open]);

  const loadUnit = async () => {
    if (!projectId || !unitId) return;

    setLoading(true);
    try {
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      available: "default",
      reserved: "secondary",
      sold: "destructive",
    };
    return variants[status] || "default";
  };

  const handleStageChange = async (newStage: string) => {
    if (!unit) return;
    
    // Validate that the new stage is a valid PipelineStageType
    const validStages = ["contact", "visit", "offer", "contract", "closed"];
    if (!validStages.includes(newStage)) return;
    
    // Update local state optimistically
    setUnit({
      ...unit,
      currentStage: newStage as PipelineStageType,
    });

    toast({
      title: "Success",
      description: `Unit stage updated to ${newStage}`,
    });
  };

  if (loading || !unit) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
          <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl font-display">
            Unit {unit.code}
          </SheetTitle>
          <p className="text-muted-foreground">{unit.projectName}</p>
          <Badge variant={getStatusVariant(unit.status)} className="w-fit">
            {unit.status.charAt(0).toUpperCase() + unit.status.slice(1)}
          </Badge>
        </SheetHeader>

        <Tabs defaultValue="details" className="mt-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6 mt-6">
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

            {/* Client Configuration */}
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
          </TabsContent>

          <TabsContent value="pipeline" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Pipeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["contact", "visit", "offer", "contract", "closed"].map((stage, index) => {
                    const isActive = unit.currentStage === stage;
                    const isPassed =
                      ["contact", "visit", "offer", "contract", "closed"].indexOf(
                        unit.currentStage
                      ) > index;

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
          </TabsContent>

          <TabsContent value="actions" className="space-y-6 mt-6">
            <ActionsTab
              relatedType="Unit"
              relatedId={unitId || ""}
              currentStage={unit.currentStage}
              availableActions={unitStageActions[unit.currentStage] || []}
              onStageChange={handleStageChange}
              onActionComplete={loadUnit}
              metadata={{
                projectId: projectId || undefined,
                projectName: unit.projectName,
              }}
            />
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
