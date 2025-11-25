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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  MoreVertical,
  ArrowUpDown,
  Edit,
  UserPlus,
  UserX,
  Trash2
} from "lucide-react";

// Mock data
const mockResources = [
  {
    id: "1",
    name: "Marco Rossi",
    avatar: "",
    role: "Project Manager",
    type: "Corporate",
    costModel: "Monthly",
    costValue: 5500,
    contractType: "Employee",
    status: "Active",
    email: "marco.rossi@company.it",
    skills: ["Planning", "Budget Control", "Team Leadership"],
    notes: "Senior PM with 10+ years experience",
    startDate: "2020-01-15",
    allocations: [
      { project: "Residenza Milano Centro", percentage: 50 },
      { project: "Torre Bicocca", percentage: 30 }
    ]
  },
  {
    id: "2",
    name: "Laura Bianchi",
    avatar: "",
    role: "Site Director (DL)",
    type: "Project-Based",
    costModel: "Daily",
    costValue: 450,
    contractType: "Freelancer",
    status: "Active",
    email: "laura.bianchi@freelance.it",
    skills: ["Site Management", "Safety", "Quality Control"],
    notes: "Specialized in residential projects",
    startDate: "2023-03-01",
    endDate: "2025-12-31",
    allocations: [
      { project: "Residenza Milano Centro", percentage: 100 }
    ]
  },
  {
    id: "3",
    name: "Giuseppe Verdi",
    avatar: "",
    role: "Safety Coordinator (CSE)",
    type: "Corporate",
    costModel: "Hourly",
    costValue: 65,
    contractType: "Employee",
    status: "Active",
    email: "giuseppe.verdi@company.it",
    skills: ["Safety Regulations", "Risk Assessment", "Training"],
    notes: "",
    startDate: "2019-06-01",
    allocations: [
      { project: "Residenza Milano Centro", percentage: 40 },
      { project: "Torre Bicocca", percentage: 40 },
      { project: "Villa Monza", percentage: 20 }
    ]
  },
  {
    id: "4",
    name: "Anna Ferrari",
    avatar: "",
    role: "Finance Controller",
    type: "Corporate",
    costModel: "Monthly",
    costValue: 4200,
    contractType: "Employee",
    status: "Active",
    email: "anna.ferrari@company.it",
    skills: ["Financial Analysis", "Reporting", "SAP"],
    notes: "Manages all project accounting",
    startDate: "2021-09-01",
    allocations: []
  },
  {
    id: "5",
    name: "Luca Romano",
    avatar: "",
    role: "Technical Director",
    type: "Corporate",
    costModel: "Monthly",
    costValue: 6500,
    contractType: "Employee",
    status: "Inactive",
    email: "luca.romano@company.it",
    skills: ["Technical Design", "BIM", "Structural Engineering"],
    notes: "Currently on leave",
    startDate: "2018-02-01",
    allocations: []
  }
];

const roleOptions = [
  "Project Manager",
  "Site Director (DL)",
  "Safety Coordinator (CSE)",
  "Technical Director",
  "Admin",
  "Finance Controller",
  "Marketing Manager",
  "IT Specialist",
  "Technician",
  "Architect",
  "Engineer"
];

export default function ResourcesTab() {
  const [resources] = useState(mockResources);
  const [selectedResource, setSelectedResource] = useState<typeof mockResources[0] | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addModalStep, setAddModalStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterContract, setFilterContract] = useState("all");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

  // New resource form state
  const [newResource, setNewResource] = useState({
    name: "",
    email: "",
    role: "",
    type: "Corporate",
    costModel: "Monthly",
    costValue: "",
    contractType: "Employee",
    skills: "",
    notes: "",
    status: true
  });

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getTypeBadge = (type: string) => {
    return type === "Corporate" ? (
      <Badge variant="default">{type}</Badge>
    ) : (
      <Badge variant="secondary">{type}</Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    return status === "Active" ? (
      <Badge variant="default" className="bg-green-500">Active</Badge>
    ) : (
      <Badge variant="secondary">Inactive</Badge>
    );
  };

  const getContractBadge = (contract: string) => {
    const variants: Record<string, "default" | "outline" | "secondary"> = {
      Employee: "default",
      Freelancer: "outline",
      "Agency": "secondary"
    };
    return <Badge variant={variants[contract] || "outline"}>{contract}</Badge>;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredResources = resources
    .filter(r => {
      const matchSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         r.role.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRole = filterRole === "all" || r.role === filterRole;
      const matchType = filterType === "all" || r.type === filterType;
      const matchStatus = filterStatus === "all" || r.status === filterStatus;
      const matchContract = filterContract === "all" || r.contractType === filterContract;
      return matchSearch && matchRole && matchType && matchStatus && matchContract;
    })
    .sort((a, b) => {
      if (!sortConfig) return 0;
      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

  const toggleRowSelection = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === filteredResources.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredResources.map(r => r.id)));
    }
  };

  const resetAddModal = () => {
    setAddModalStep(1);
    setNewResource({
      name: "",
      email: "",
      role: "",
      type: "Corporate",
      costModel: "Monthly",
      costValue: "",
      contractType: "Employee",
      skills: "",
      notes: "",
      status: true
    });
  };

  const handleCreateResource = () => {
    // UI only - would normally save to backend
    console.log("Creating resource:", newResource);
    setAddModalOpen(false);
    resetAddModal();
  };

  const renderModalContent = () => {
    switch (addModalStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={newResource.name}
                onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
                placeholder="e.g. Marco Rossi"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={newResource.email}
                onChange={(e) => setNewResource({ ...newResource, email: e.target.value })}
                placeholder="email@company.it"
              />
            </div>
            <div>
              <Label htmlFor="role">Role *</Label>
              <Select value={newResource.role} onValueChange={(v) => setNewResource({ ...newResource, role: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  {roleOptions.map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="type">Type *</Label>
              <Select value={newResource.type} onValueChange={(v) => setNewResource({ ...newResource, type: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  <SelectItem value="Corporate">Corporate</SelectItem>
                  <SelectItem value="Project-Based">Project-Based</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="costModel">Cost Model *</Label>
              <Select value={newResource.costModel} onValueChange={(v) => setNewResource({ ...newResource, costModel: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  <SelectItem value="Hourly">Hourly</SelectItem>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="costValue">Cost Value (€) *</Label>
              <Input
                id="costValue"
                type="number"
                value={newResource.costValue}
                onChange={(e) => setNewResource({ ...newResource, costValue: e.target.value })}
                placeholder="e.g. 5500"
              />
            </div>
            <div>
              <Label htmlFor="contractType">Contract Type *</Label>
              <Select value={newResource.contractType} onValueChange={(v) => setNewResource({ ...newResource, contractType: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card z-50">
                  <SelectItem value="Employee">Employee</SelectItem>
                  <SelectItem value="Freelancer">Freelancer</SelectItem>
                  <SelectItem value="Agency">Agency / Consulting firm</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="skills">Skills (comma-separated)</Label>
              <Input
                id="skills"
                value={newResource.skills}
                onChange={(e) => setNewResource({ ...newResource, skills: e.target.value })}
                placeholder="e.g. Planning, Budget Control, Team Leadership"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={newResource.notes}
                onChange={(e) => setNewResource({ ...newResource, notes: e.target.value })}
                placeholder="Additional information about this resource"
                rows={4}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="status">Status</Label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {newResource.status ? "Active" : "Inactive"}
                </span>
                <Switch
                  id="status"
                  checked={newResource.status}
                  onCheckedChange={(checked) => setNewResource({ ...newResource, status: checked })}
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (filteredResources.length === 0 && searchTerm === "" && filterRole === "all") {
    return (
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Resource Registry</h2>
            <p className="text-muted-foreground mt-1">
              Manage all personnel, roles, cost types and availability.
            </p>
          </div>
          <Button onClick={() => setAddModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Resource
          </Button>
        </div>

        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <UserPlus className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No resources added yet</h3>
              <p className="text-muted-foreground mt-1">
                Add your first team member to begin tracking HR & productivity.
              </p>
            </div>
            <Button onClick={() => setAddModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Resource
            </Button>
          </div>
        </Card>

        {/* Add Resource Modal */}
        <Dialog open={addModalOpen} onOpenChange={(open) => {
          setAddModalOpen(open);
          if (!open) resetAddModal();
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Resource - Step {addModalStep} of 3</DialogTitle>
            </DialogHeader>
            {renderModalContent()}
            <DialogFooter className="gap-2">
              {addModalStep > 1 && (
                <Button variant="outline" onClick={() => setAddModalStep(addModalStep - 1)}>
                  Previous
                </Button>
              )}
              <Button variant="outline" onClick={() => {
                setAddModalOpen(false);
                resetAddModal();
              }}>
                Cancel
              </Button>
              {addModalStep < 3 ? (
                <Button onClick={() => setAddModalStep(addModalStep + 1)}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleCreateResource}>
                  Create Resource
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sub-header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Resource Registry</h2>
          <p className="text-muted-foreground mt-1">
            Manage all personnel, roles, cost types, and availability.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Roles Settings
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card z-50">
              <DropdownMenuItem>Manage Roles</DropdownMenuItem>
              <DropdownMenuItem>Add Custom Role</DropdownMenuItem>
              <DropdownMenuItem>Role Permissions</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={() => setAddModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Resource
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
                placeholder="Search by name or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger>
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Roles</SelectItem>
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
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterContract} onValueChange={setFilterContract}>
              <SelectTrigger>
                <SelectValue placeholder="All Contracts" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                <SelectItem value="all">All Contracts</SelectItem>
                <SelectItem value="Employee">Employee</SelectItem>
                <SelectItem value="Freelancer">Freelancer</SelectItem>
                <SelectItem value="Agency">Agency</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Resource Table */}
      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={selectedRows.size === filteredResources.length && filteredResources.length > 0}
                      onCheckedChange={toggleAllRows}
                    />
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" onClick={() => handleSort("name")}>
                      Name
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" onClick={() => handleSort("role")}>
                      Role
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Cost Model</TableHead>
                  <TableHead className="text-right">Cost Value</TableHead>
                  <TableHead>Contract Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResources.map((resource) => (
                  <TableRow
                    key={resource.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedResource(resource)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedRows.has(resource.id)}
                        onCheckedChange={() => toggleRowSelection(resource.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={resource.avatar} />
                          <AvatarFallback>{getInitials(resource.name)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{resource.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{resource.role}</Badge>
                    </TableCell>
                    <TableCell>{getTypeBadge(resource.type)}</TableCell>
                    <TableCell>{resource.costModel}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(resource.costValue)}
                    </TableCell>
                    <TableCell>{getContractBadge(resource.contractType)}</TableCell>
                    <TableCell>{getStatusBadge(resource.status)}</TableCell>
                     <TableCell onClick={(e) => e.stopPropagation()}>
                       <div className="flex items-center gap-1">
                         <Button
                           variant="ghost"
                           size="icon"
                           onClick={() => setSelectedResource(resource)}
                           title="Quick Assign to Project"
                         >
                           <UserPlus className="h-4 w-4" />
                         </Button>
                         <DropdownMenu>
                           <DropdownMenuTrigger asChild>
                             <Button variant="ghost" size="icon">
                               <MoreVertical className="h-4 w-4" />
                             </Button>
                           </DropdownMenuTrigger>
                           <DropdownMenuContent align="end" className="bg-card z-50">
                             <DropdownMenuItem onClick={() => setSelectedResource(resource)}>
                               <Edit className="h-4 w-4 mr-2" />
                               Edit Details
                             </DropdownMenuItem>
                             <DropdownMenuItem>
                               <UserPlus className="h-4 w-4 mr-2" />
                               Assign to Project
                             </DropdownMenuItem>
                             <DropdownMenuItem className="text-destructive">
                               <UserX className="h-4 w-4 mr-2" />
                               Disable
                             </DropdownMenuItem>
                           </DropdownMenuContent>
                         </DropdownMenu>
                       </div>
                     </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Side Panel */}
      <Sheet open={!!selectedResource} onOpenChange={() => setSelectedResource(null)}>
        <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
          {selectedResource && (
            <>
              <SheetHeader>
                <SheetTitle>Resource Detail & Edit</SheetTitle>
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
                    <p className="text-muted-foreground">{selectedResource.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline">{selectedResource.role}</Badge>
                      {getTypeBadge(selectedResource.type)}
                      {getStatusBadge(selectedResource.status)}
                    </div>
                  </div>
                </div>

                {/* Cost & Contract */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Cost & Contract</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cost Model</span>
                      <span className="font-medium">{selectedResource.costModel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cost Value</span>
                      <span className="font-semibold">{formatCurrency(selectedResource.costValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contract Type</span>
                      <span>{getContractBadge(selectedResource.contractType)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Start Date</span>
                      <span className="font-medium">
                        {new Date(selectedResource.startDate).toLocaleDateString("it-IT")}
                      </span>
                    </div>
                    {selectedResource.endDate && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">End Date</span>
                        <span className="font-medium">
                          {new Date(selectedResource.endDate).toLocaleDateString("it-IT")}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Role & Competences */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Role & Competences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-muted-foreground">Role</Label>
                      <div className="mt-1">
                        <Badge variant="outline" className="text-sm">
                          {selectedResource.role}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Skills</Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedResource.skills.map((skill, idx) => (
                          <Badge key={idx} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {selectedResource.notes && (
                      <div>
                        <Label className="text-muted-foreground">Notes</Label>
                        <p className="text-sm mt-1">{selectedResource.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Project Allocations Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Project Allocations Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {selectedResource.allocations.length > 0 ? (
                      <>
                        <div className="space-y-2">
                          {selectedResource.allocations.map((alloc, idx) => (
                            <div key={idx} className="flex justify-between items-center py-2 border-b last:border-0">
                              <span className="text-sm">{alloc.project}</span>
                              <Badge variant="outline">{alloc.percentage}%</Badge>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between pt-2 font-semibold">
                          <span>Total Allocation</span>
                          <span>
                            {selectedResource.allocations.reduce((sum, a) => sum + a.percentage, 0)}%
                          </span>
                        </div>
                        <Button variant="outline" className="w-full">
                          Manage Allocation
                        </Button>
                      </>
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        <p>No project allocations yet</p>
                        <Button variant="outline" className="mt-2">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Assign to Project
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Delete / Disable Options */}
                <Card className="border-destructive/50">
                  <CardHeader>
                    <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="destructive" className="w-full">
                      <UserX className="h-4 w-4 mr-2" />
                      Disable Resource
                    </Button>
                    <Button variant="outline" className="w-full text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Archive / Remove
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Add Resource Modal */}
      <Dialog open={addModalOpen} onOpenChange={(open) => {
        setAddModalOpen(open);
        if (!open) resetAddModal();
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Resource - Step {addModalStep} of 3</DialogTitle>
          </DialogHeader>
          {renderModalContent()}
          <DialogFooter className="gap-2">
            {addModalStep > 1 && (
              <Button variant="outline" onClick={() => setAddModalStep(addModalStep - 1)}>
                Previous
              </Button>
            )}
            <Button variant="outline" onClick={() => {
              setAddModalOpen(false);
              resetAddModal();
            }}>
              Cancel
            </Button>
            {addModalStep < 3 ? (
              <Button onClick={() => setAddModalStep(addModalStep + 1)}>
                Next
              </Button>
            ) : (
              <Button onClick={handleCreateResource}>
                Create Resource
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
