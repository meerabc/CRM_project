import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Search,
  Plus,
  Trash2,
  ExternalLink,
  AlertCircle,
  CheckCircle
} from "lucide-react";

// Types
interface Resource {
  id: string;
  name: string;
  avatar: string;
  role: string;
  type: string;
  allocations: Record<string, number>;
}

// Mock data
const mockProjects = [
  { id: "1", name: "Residenza Milano Centro", status: "Construction" },
  { id: "2", name: "Torre Bicocca", status: "Construction" },
  { id: "3", name: "Villa Monza", status: "Completed" },
  { id: "4", name: "Nuovo Quartiere Roma", status: "Design" }
];

const mockResources: Resource[] = [
  {
    id: "1",
    name: "Marco Rossi",
    avatar: "",
    role: "Project Manager",
    type: "Corporate",
    allocations: {
      "1": 50,
      "2": 30
    }
  },
  {
    id: "2",
    name: "Laura Bianchi",
    avatar: "",
    role: "Site Director (DL)",
    type: "Project-Based",
    allocations: {
      "1": 100
    }
  },
  {
    id: "3",
    name: "Giuseppe Verdi",
    avatar: "",
    role: "Safety Coordinator (CSE)",
    type: "Corporate",
    allocations: {
      "1": 40,
      "2": 40,
      "3": 20
    }
  },
  {
    id: "4",
    name: "Anna Ferrari",
    avatar: "",
    role: "Finance Controller",
    type: "Corporate",
    allocations: {}
  },
  {
    id: "5",
    name: "Luca Romano",
    avatar: "",
    role: "Technical Director",
    type: "Corporate",
    allocations: {
      "2": 60,
      "4": 30
    }
  },
  {
    id: "6",
    name: "Sofia Marino",
    avatar: "",
    role: "Architect",
    type: "Project-Based",
    allocations: {
      "4": 80
    }
  },
  {
    id: "7",
    name: "Paolo Conti",
    avatar: "",
    role: "Engineer",
    type: "Corporate",
    allocations: {
      "1": 45,
      "2": 55
    }
  }
];

const mockTimelineData = [
  { month: "Jan", percentage: 40 },
  { month: "Feb", percentage: 30 },
  { month: "Mar", percentage: 60 },
  { month: "Apr", percentage: 50 },
  { month: "May", percentage: 70 },
  { month: "Jun", percentage: 80 }
];

const roleOptions = [
  "All Roles",
  "Project Manager",
  "Site Director (DL)",
  "Safety Coordinator (CSE)",
  "Technical Director",
  "Admin",
  "Finance Controller",
  "Marketing Manager",
  "Architect",
  "Engineer"
];

export default function AllocationTab() {
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [allocationModalOpen, setAllocationModalOpen] = useState(false);
  const [allocationModalStep, setAllocationModalStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("All Roles");
  const [filterType, setFilterType] = useState("all");
  const [showOnlyAllocated, setShowOnlyAllocated] = useState(false);

  // Allocation modal state
  const [newAllocation, setNewAllocation] = useState({
    resourceId: "",
    projectId: "",
    percentage: "",
    notes: ""
  });

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getTotalAllocation = (allocations: Record<string, number>) => {
    return Object.values(allocations).reduce((sum, val) => sum + val, 0);
  };

  const getAllocationColor = (total: number) => {
    if (total === 0) return "text-muted-foreground";
    if (total <= 80) return "text-green-600";
    if (total <= 100) return "text-yellow-600";
    return "text-red-600";
  };

  const getAllocationBgColor = (total: number) => {
    if (total === 0) return "bg-muted/20";
    if (total <= 80) return "bg-green-50";
    if (total <= 100) return "bg-yellow-50";
    return "bg-red-50";
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      Construction: "default",
      Design: "outline",
      Completed: "secondary"
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const getTypeBadge = (type: string) => {
    return type === "Corporate" ? (
      <Badge variant="default">{type}</Badge>
    ) : (
      <Badge variant="secondary">{type}</Badge>
    );
  };

  const getWorkloadStatus = (total: number) => {
    if (total === 0) return { label: "Unallocated", color: "text-muted-foreground", icon: AlertCircle };
    if (total < 80) return { label: "Underused", color: "text-yellow-600", icon: AlertCircle };
    if (total <= 100) return { label: "Balanced", color: "text-green-600", icon: CheckCircle };
    return { label: "Overloaded", color: "text-red-600", icon: AlertCircle };
  };

  const handleAllocationChange = (resourceId: string, projectId: string, value: string) => {
    const numValue = parseInt(value) || 0;
    if (numValue < 0 || numValue > 100) return;

    setResources(prevResources =>
      prevResources.map(r =>
        r.id === resourceId
          ? {
              ...r,
              allocations: {
                ...r.allocations,
                [projectId]: numValue
              }
            }
          : r
      )
    );
  };

  const removeAllocation = (resourceId: string, projectId: string) => {
    setResources(prevResources =>
      prevResources.map(r => {
        if (r.id === resourceId) {
          const newAllocations = { ...r.allocations };
          delete newAllocations[projectId];
          return { ...r, allocations: newAllocations };
        }
        return r;
      })
    );
  };

  const handleQuickAssign = (projectId: string) => {
    if (!selectedResource) return;
    
    setResources(prevResources =>
      prevResources.map(r =>
        r.id === selectedResource.id
          ? {
              ...r,
              allocations: {
                ...r.allocations,
                [projectId]: 10
              }
            }
          : r
      )
    );
    
    // Update selected resource
    setSelectedResource({
      ...selectedResource,
      allocations: {
        ...selectedResource.allocations,
        [projectId]: 10
      }
    });
  };

  const resetAllocationModal = () => {
    setAllocationModalStep(1);
    setNewAllocation({
      resourceId: "",
      projectId: "",
      percentage: "",
      notes: ""
    });
  };

  const handleSaveAllocation = () => {
    const numValue = parseInt(newAllocation.percentage) || 0;
    handleAllocationChange(newAllocation.resourceId, newAllocation.projectId, newAllocation.percentage);
    setAllocationModalOpen(false);
    resetAllocationModal();
  };

  const filteredResources = resources.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = filterRole === "All Roles" || r.role === filterRole;
    const matchType = filterType === "all" || r.type === filterType;
    const matchAllocated = !showOnlyAllocated || Object.keys(r.allocations).length > 0;
    return matchSearch && matchRole && matchType && matchAllocated;
  });

  const getProjectTotal = (projectId: string) => {
    return resources.reduce((sum, r) => sum + (r.allocations[projectId] || 0), 0);
  };

  const renderAllocationModalContent = () => {
    switch (allocationModalStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="modal-resource">Select Resource *</Label>
              <Select
                value={newAllocation.resourceId}
                onValueChange={(v) => setNewAllocation({ ...newAllocation, resourceId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose resource" />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  {resources.map(r => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.name} - {r.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="modal-project">Select Project *</Label>
              <Select
                value={newAllocation.projectId}
                onValueChange={(v) => setNewAllocation({ ...newAllocation, projectId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose project" />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  {mockProjects.map(p => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="modal-percentage">Allocation Percentage (%) *</Label>
              <Input
                id="modal-percentage"
                type="number"
                min="0"
                max="100"
                value={newAllocation.percentage}
                onChange={(e) => setNewAllocation({ ...newAllocation, percentage: e.target.value })}
                placeholder="e.g. 50"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter a value between 0 and 100
              </p>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="modal-notes">Optional Notes</Label>
              <Textarea
                id="modal-notes"
                value={newAllocation.notes}
                onChange={(e) => setNewAllocation({ ...newAllocation, notes: e.target.value })}
                placeholder="Additional information about this allocation"
                rows={4}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (resources.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Project Allocation</h2>
          <p className="text-muted-foreground mt-1">
            Assign resources to projects/SPVs and manage allocation percentages.
          </p>
        </div>

        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No resources found</h3>
              <p className="text-muted-foreground mt-1">
                Add resources in the 'Resources & Roles' tab to begin allocations.
              </p>
            </div>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Go to Resources & Roles
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (mockProjects.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Project Allocation</h2>
          <p className="text-muted-foreground mt-1">
            Assign resources to projects/SPVs and manage allocation percentages.
          </p>
        </div>

        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No projects available</h3>
              <p className="text-muted-foreground mt-1">
                Create at least one construction project to enable allocations.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Project Allocation</h2>
          <p className="text-muted-foreground mt-1">
            Assign resources to projects/SPVs and manage allocation percentages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log("Auto-balance allocation")}
            title="Auto-balance workload across resources"
          >
            Auto-Balance
          </Button>
          <Button onClick={() => setAllocationModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Quick Assign Resource
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                {roleOptions.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger>
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Corporate">Corporate</SelectItem>
                <SelectItem value="Project-Based">Project-Based</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 col-span-2">
              <Switch
                checked={showOnlyAllocated}
                onCheckedChange={setShowOnlyAllocated}
              />
              <Label className="text-sm">Show only allocated resources</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Allocation Matrix */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="sticky left-0 z-20 bg-muted/50 px-4 py-3 text-left font-semibold min-w-[200px]">
                    Resource
                  </th>
                  <th className="sticky left-[200px] z-20 bg-muted/50 px-4 py-3 text-left font-semibold min-w-[150px]">
                    Role
                  </th>
                  <th className="sticky left-[350px] z-20 bg-muted/50 px-4 py-3 text-left font-semibold min-w-[120px]">
                    Type
                  </th>
                  <th className="sticky left-[470px] z-20 bg-muted/50 px-4 py-3 text-center font-semibold min-w-[120px]">
                    Total %
                  </th>
                  {mockProjects.map(project => (
                    <th key={project.id} className="px-4 py-3 text-center font-semibold min-w-[150px] border-l">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-sm">{project.name}</span>
                        {getStatusBadge(project.status)}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredResources.map((resource) => {
                  const totalAllocation = getTotalAllocation(resource.allocations);
                  return (
                    <tr
                      key={resource.id}
                      className="border-b hover:bg-muted/20 cursor-pointer"
                      onClick={() => setSelectedResource(resource)}
                    >
                      <td className="sticky left-0 z-10 bg-card px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={resource.avatar} />
                            <AvatarFallback>{getInitials(resource.name)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{resource.name}</span>
                        </div>
                      </td>
                      <td className="sticky left-[200px] z-10 bg-card px-4 py-3">
                        <Badge variant="outline" className="text-xs">{resource.role}</Badge>
                      </td>
                      <td className="sticky left-[350px] z-10 bg-card px-4 py-3">
                        {getTypeBadge(resource.type)}
                      </td>
                      <td className="sticky left-[470px] z-10 bg-card px-4 py-3">
                        <div className={`text-center font-bold ${getAllocationColor(totalAllocation)}`}>
                          {totalAllocation}%
                        </div>
                      </td>
                      {mockProjects.map(project => (
                        <td
                          key={project.id}
                          className="px-4 py-3 text-center border-l"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {resource.allocations[project.id] !== undefined ? (
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={resource.allocations[project.id]}
                              onChange={(e) => handleAllocationChange(resource.id, project.id, e.target.value)}
                              className="w-20 h-8 text-center mx-auto"
                            />
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAllocationChange(resource.id, project.id, "10")}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
                {/* Project Totals Row */}
                <tr className="border-t-2 bg-muted/30 font-semibold">
                  <td className="sticky left-0 z-10 bg-muted/30 px-4 py-3" colSpan={4}>
                    Project Totals (Allocated %)
                  </td>
                  {mockProjects.map(project => {
                    const total = getProjectTotal(project.id);
                    return (
                      <td key={project.id} className="px-4 py-3 text-center border-l">
                        <span className={total > 100 ? "text-red-600" : "text-green-600"}>
                          {total}%
                        </span>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Side Panel */}
      <Sheet open={!!selectedResource} onOpenChange={() => setSelectedResource(null)}>
        <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
          {selectedResource && (
            <>
              <SheetHeader>
                <SheetTitle>Resource Details & Allocations</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Resource Summary */}
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedResource.avatar} />
                    <AvatarFallback className="text-lg">
                      {getInitials(selectedResource.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{selectedResource.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline">{selectedResource.role}</Badge>
                      {getTypeBadge(selectedResource.type)}
                    </div>
                    <Button variant="link" className="p-0 h-auto mt-2">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Open Resource Details
                    </Button>
                  </div>
                </div>

                {/* Allocation Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Allocation Timeline (Monthly)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {mockTimelineData.map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{item.month}</span>
                          <span className="font-medium">{item.percentage}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Project Allocations List */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Project Allocations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {Object.entries(selectedResource.allocations).length > 0 ? (
                      Object.entries(selectedResource.allocations).map(([projectId, percentage]) => {
                        const project = mockProjects.find(p => p.id === projectId);
                        return (
                          <div
                            key={projectId}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="font-medium">{project?.name}</div>
                              <div className="text-sm text-muted-foreground mt-1">
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={percentage}
                                  onChange={(e) => handleAllocationChange(selectedResource.id, projectId, e.target.value)}
                                  className="w-20 h-7 text-center inline-block"
                                />
                                <span className="ml-2">% allocation</span>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeAllocation(selectedResource.id, projectId)}
                              className="text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        <p>No allocations yet</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Workload Indicators */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Workload Indicators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-4">
                      <div className={`p-4 rounded-lg ${getAllocationBgColor(getTotalAllocation(selectedResource.allocations))}`}>
                        <div className="text-sm text-muted-foreground">Total Allocation</div>
                        <div className={`text-2xl font-bold ${getAllocationColor(getTotalAllocation(selectedResource.allocations))}`}>
                          {getTotalAllocation(selectedResource.allocations)}%
                        </div>
                      </div>
                      <div className="p-4 rounded-lg border">
                        <div className="text-sm text-muted-foreground">Optimal Range</div>
                        <div className="text-lg font-semibold">80–100%</div>
                      </div>
                      <div className="p-4 rounded-lg border">
                        <div className="text-sm text-muted-foreground">Status</div>
                        <div className={`text-lg font-semibold flex items-center gap-2 ${getWorkloadStatus(getTotalAllocation(selectedResource.allocations)).color}`}>
                          {(() => {
                            const status = getWorkloadStatus(getTotalAllocation(selectedResource.allocations));
                            const Icon = status.icon;
                            return (
                              <>
                                <Icon className="h-5 w-5" />
                                {status.label}
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Assign */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Assign</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select onValueChange={handleQuickAssign}>
                      <SelectTrigger>
                        <SelectValue placeholder="Assign to project..." />
                      </SelectTrigger>
                      <SelectContent className="bg-card z-50">
                        {mockProjects
                          .filter(p => !selectedResource.allocations[p.id])
                          .map(project => (
                            <SelectItem key={project.id} value={project.id}>
                              {project.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-2">
                      Default allocation: 10%
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Manage Allocation Modal */}
      <Dialog open={allocationModalOpen} onOpenChange={(open) => {
        setAllocationModalOpen(open);
        if (!open) resetAllocationModal();
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Manage Allocation - Step {allocationModalStep} of 3</DialogTitle>
          </DialogHeader>
          {renderAllocationModalContent()}
          <DialogFooter className="gap-2">
            {allocationModalStep > 1 && (
              <Button variant="outline" onClick={() => setAllocationModalStep(allocationModalStep - 1)}>
                Previous
              </Button>
            )}
            <Button variant="outline" onClick={() => {
              setAllocationModalOpen(false);
              resetAllocationModal();
            }}>
              Cancel
            </Button>
            {allocationModalStep < 3 ? (
              <Button onClick={() => setAllocationModalStep(allocationModalStep + 1)}>
                Next
              </Button>
            ) : (
              <Button onClick={handleSaveAllocation}>
                Save Allocation
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
