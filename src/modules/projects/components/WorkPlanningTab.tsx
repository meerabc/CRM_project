import { useState } from "react";
import { Calendar, ChevronDown, ChevronRight, MoreVertical, Plus, Clock, AlertCircle, Link2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PhaseEditorDrawer } from "./PhaseEditorDrawer";
import { toast } from "sonner";

interface SubPhase {
  id: string;
  name: string;
  plannedStart: string;
  plannedEnd: string;
  progress: number;
  status: "on-time" | "at-risk" | "delayed";
  linkedItems?: string[];
}

interface Phase {
  id: string;
  name: string;
  plannedStart: string;
  plannedEnd: string;
  progress: number;
  status: "on-time" | "at-risk" | "delayed";
  subPhases: SubPhase[];
}

const mockPhases: Phase[] = [
  {
    id: "1",
    name: "Excavation",
    plannedStart: "2024-01-15",
    plannedEnd: "2024-02-28",
    progress: 85,
    status: "on-time",
    subPhases: [
      { id: "1-1", name: "Site Preparation", plannedStart: "2024-01-15", plannedEnd: "2024-01-30", progress: 100, status: "on-time" },
      { id: "1-2", name: "Foundation Excavation", plannedStart: "2024-02-01", plannedEnd: "2024-02-28", progress: 70, status: "on-time" },
    ],
  },
  {
    id: "2",
    name: "Structures",
    plannedStart: "2024-03-01",
    plannedEnd: "2024-05-31",
    progress: 45,
    status: "at-risk",
    subPhases: [
      { id: "2-1", name: "Foundation Casting", plannedStart: "2024-03-01", plannedEnd: "2024-03-31", progress: 100, status: "on-time" },
      { id: "2-2", name: "Column & Beam Installation", plannedStart: "2024-04-01", plannedEnd: "2024-05-31", progress: 20, status: "at-risk", linkedItems: ["ODS-001"] },
    ],
  },
  {
    id: "3",
    name: "Masonry",
    plannedStart: "2024-06-01",
    plannedEnd: "2024-07-31",
    progress: 10,
    status: "delayed",
    subPhases: [
      { id: "3-1", name: "External Walls", plannedStart: "2024-06-01", plannedEnd: "2024-07-15", progress: 15, status: "delayed" },
      { id: "3-2", name: "Internal Partitions", plannedStart: "2024-07-16", plannedEnd: "2024-07-31", progress: 0, status: "on-time" },
    ],
  },
  {
    id: "4",
    name: "MEP Systems",
    plannedStart: "2024-08-01",
    plannedEnd: "2024-09-30",
    progress: 0,
    status: "on-time",
    subPhases: [],
  },
  {
    id: "5",
    name: "Finishes",
    plannedStart: "2024-10-01",
    plannedEnd: "2024-11-30",
    progress: 0,
    status: "on-time",
    subPhases: [],
  },
  {
    id: "6",
    name: "External Works",
    plannedStart: "2024-12-01",
    plannedEnd: "2024-12-20",
    progress: 0,
    status: "on-time",
    subPhases: [],
  },
  {
    id: "7",
    name: "Testing & Delivery",
    plannedStart: "2024-12-21",
    plannedEnd: "2025-01-15",
    progress: 0,
    status: "on-time",
    subPhases: [],
  },
];

export function WorkPlanningTab() {
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set(["1", "2", "3"]));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editMode, setEditMode] = useState<"phase" | "subphase">("phase");
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null);
  const [selectedSubPhase, setSelectedSubPhase] = useState<SubPhase | null>(null);

  const togglePhase = (phaseId: string) => {
    const newExpanded = new Set(expandedPhases);
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId);
    } else {
      newExpanded.add(phaseId);
    }
    setExpandedPhases(newExpanded);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: Phase["status"]) => {
    const config = {
      "on-time": { variant: "default" as const, label: "On Time" },
      "at-risk": { variant: "secondary" as const, label: "At Risk" },
      "delayed": { variant: "destructive" as const, label: "Delayed" },
    };
    return <Badge variant={config[status].variant}>{config[status].label}</Badge>;
  };

  const getStatusColor = (status: Phase["status"]) => {
    return {
      "on-time": "bg-primary",
      "at-risk": "bg-secondary",
      "delayed": "bg-destructive",
    }[status];
  };

  const handleEditPhase = (phase: Phase) => {
    setSelectedPhase(phase);
    setSelectedSubPhase(null);
    setEditMode("phase");
    setDrawerOpen(true);
  };

  const handleEditSubPhase = (phase: Phase, subPhase: SubPhase) => {
    setSelectedPhase(phase);
    setSelectedSubPhase(subPhase);
    setEditMode("subphase");
    setDrawerOpen(true);
  };

  const handleAddSubPhase = (phase: Phase) => {
    setSelectedPhase(phase);
    setSelectedSubPhase(null);
    setEditMode("subphase");
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: Timeline Overview (Gantt Preview) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Timeline Overview
          </CardTitle>
          <CardDescription>Visual progress tracking of all construction phases</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockPhases.map((phase) => (
            <div key={phase.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-sm">{phase.name}</span>
                    {getStatusBadge(phase.status)}
                    <span className="text-xs text-muted-foreground">
                      {formatDate(phase.plannedStart)} → {formatDate(phase.plannedEnd)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-md">
                      <div className="relative h-8 bg-muted rounded-md overflow-hidden">
                        <div
                          className={`absolute inset-y-0 left-0 ${getStatusColor(phase.status)} opacity-80 transition-all`}
                          style={{ width: `${phase.progress}%` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-medium text-foreground mix-blend-difference">
                            {phase.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditPhase(phase)}
                    >
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* SECTION 2: Detailed Phase Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Detailed Phase Management</h3>
        </div>

        {mockPhases.map((phase) => (
          <Card key={phase.id}>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => togglePhase(phase.id)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    {expandedPhases.has(phase.id) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                  <div>
                    <CardTitle className="text-base">{phase.name}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {formatDate(phase.plannedStart)} → {formatDate(phase.plannedEnd)}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-medium">{phase.progress}%</div>
                    <div className="text-xs text-muted-foreground">Progress</div>
                  </div>
                  {getStatusBadge(phase.status)}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        handleAddSubPhase(phase);
                      }}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Sub-Phase
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        handleEditPhase(phase);
                      }}>
                        <Clock className="mr-2 h-4 w-4" />
                        Edit Phase
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        toast.info("Feature coming soon");
                      }}>
                        <Link2 className="mr-2 h-4 w-4" />
                        Link to ODS / Variants
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        toast.info("Feature coming soon");
                      }}>
                        <AlertCircle className="mr-2 h-4 w-4" />
                        View Issues
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>

            {expandedPhases.has(phase.id) && phase.subPhases.length > 0 && (
              <CardContent className="pt-0">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Sub-Phase Name</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Planned Start</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Planned End</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Progress</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Status</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Linked Items</th>
                        <th className="text-right text-xs font-medium text-muted-foreground p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {phase.subPhases.map((subPhase) => (
                        <tr key={subPhase.id} className="border-b last:border-0 hover:bg-muted/30">
                          <td className="p-3 text-sm">{subPhase.name}</td>
                          <td className="p-3 text-sm text-muted-foreground">{formatDate(subPhase.plannedStart)}</td>
                          <td className="p-3 text-sm text-muted-foreground">{formatDate(subPhase.plannedEnd)}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <Progress value={subPhase.progress} className="h-2 w-20" />
                              <span className="text-xs font-medium">{subPhase.progress}%</span>
                            </div>
                          </td>
                          <td className="p-3">{getStatusBadge(subPhase.status)}</td>
                          <td className="p-3">
                            {subPhase.linkedItems && subPhase.linkedItems.length > 0 ? (
                              <div className="flex gap-1">
                                {subPhase.linkedItems.map((item) => (
                                  <Badge key={item} variant="outline" className="text-xs">
                                    {item}
                                  </Badge>
                                ))}
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="p-3 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditSubPhase(phase, subPhase)}
                            >
                              Edit
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {phase.subPhases.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    No sub-phases defined yet
                  </div>
                )}
              </CardContent>
            )}

            {expandedPhases.has(phase.id) && phase.subPhases.length === 0 && (
              <CardContent className="pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleAddSubPhase(phase)}
                  className="w-full"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add First Sub-Phase
                </Button>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <PhaseEditorDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        mode={editMode}
        phase={selectedPhase}
        subPhase={selectedSubPhase}
      />
    </div>
  );
}
