import { useState } from "react";
import { Project, ProjectStatus, ProjectStatusType } from "@/types/project";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Eye, Pencil, Trash2, Search, ExternalLink, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProjectTableProps {
  projects: Project[];
  managers: string[];
  onView: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onFilterChange: (filters: { status?: ProjectStatusType; manager?: string; search?: string }) => void;
}

const statusConfig: Record<ProjectStatusType, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  [ProjectStatus.DESIGN]: { label: "Design", variant: "secondary" },
  [ProjectStatus.PERMIT_REQUEST]: { label: "Permit Request", variant: "outline" },
  [ProjectStatus.UNDER_CONSTRUCTION]: { label: "Under Construction", variant: "default" },
  [ProjectStatus.OCCUPANCY]: { label: "Occupancy", variant: "default" },
};

export default function ProjectTable({
  projects,
  managers,
  onView,
  onEdit,
  onDelete,
  onFilterChange,
}: ProjectTableProps) {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [managerFilter, setManagerFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    onFilterChange({
      status: value === "all" ? undefined : (value as ProjectStatusType),
      manager: managerFilter === "all" ? undefined : managerFilter,
      search: searchQuery || undefined,
    });
  };

  const handleManagerChange = (value: string) => {
    setManagerFilter(value);
    onFilterChange({
      status: statusFilter === "all" ? undefined : (statusFilter as ProjectStatusType),
      manager: value === "all" ? undefined : value,
      search: searchQuery || undefined,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onFilterChange({
      status: statusFilter === "all" ? undefined : (statusFilter as ProjectStatusType),
      manager: managerFilter === "all" ? undefined : managerFilter,
      search: value || undefined,
    });
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  const renderMobileActions = (project: Project) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className='md:hidden'>
          <DropdownMenuItem onClick={() => onView(project)}>
            <Eye className="h-4 w-4 mr-2" />
            Quick View
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate(`/projects/${project.id}/details`)}>
            <ExternalLink className="h-4 w-4 mr-2" />
            Full Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate(`/projects/${project.id}/edit`)}>
            <Pencil className="h-4 w-4 mr-2" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => setDeleteId(project.id)}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
  );

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={handleStatusChange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.entries(statusConfig).map(([key, config]) => (
              <SelectItem key={key} value={key}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={managerFilter} onValueChange={handleManagerChange}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filter by manager" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Managers</SelectItem>
            {managers.map((manager) => (
              <SelectItem key={manager} value={manager}>
                {manager}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border bg-card p-8 text-center text-muted-foreground">
          No projects found. Try adjusting your filters.
        </div>
      ) : (
        <>
          {/* Mobile Card View - visible on screens < 768px */}
          <div className="block md:hidden space-y-3">
            {projects.map((project) => {
              const totalUnits = project.totalUnits ?? project.units ?? 0;
              const soldUnits = project.soldUnits ?? 0;
              const remainingUnits = Math.max(totalUnits - soldUnits, 0);

              return (
                <Card key={project.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-base truncate">
                          {project.name}
                        </div>
                        <div className="text-sm text-muted-foreground truncate mt-1">
                          {project.location}
                        </div>
                      </div>
                      {renderMobileActions(project)}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 items-center">
                      <Badge variant={statusConfig[project.status].variant} className="text-xs">
                        {statusConfig[project.status].label}
                      </Badge>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total Units:</span>
                        <div className="font-medium">{totalUnits > 0 ? totalUnits : "—"}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Sold:</span>
                        <div className="font-medium">{soldUnits > 0 ? soldUnits : "—"}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Remaining:</span>
                        <div className="font-medium">{totalUnits > 0 ? remainingUnits : "—"}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Manager:</span>
                        <div className="font-medium truncate">{project.manager}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Desktop Table View - visible on screens >= 768px */}
          <div className="rounded-lg border shadow">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead >Status</TableHead>
                  <TableHead title="Total residential units in the project">Total Units</TableHead>
                  <TableHead title="Units marked as sold">Sold Units</TableHead>
                  <TableHead title="Total minus sold">Remaining Units</TableHead>
                  <TableHead>Manager</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => {
                  const totalUnits = project.totalUnits ?? project.units ?? 0;
                  const soldUnits = project.soldUnits ?? 0;
                  const remainingUnits = Math.max(totalUnits - soldUnits, 0);
                  
                  return (
                    <TableRow key={project.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{project.name}</TableCell>
                      <TableCell className="text-muted-foreground">{project.location}</TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[project.status].variant}>
                          {statusConfig[project.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>{totalUnits > 0 ? totalUnits : "—"}</TableCell>
                      <TableCell>{soldUnits > 0 ? soldUnits : "—"}</TableCell>
                      <TableCell>{totalUnits > 0 ? remainingUnits : "—"}</TableCell>
                      <TableCell>{project.manager}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onView(project)}
                            title="Quick view"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate(`/projects/${project.id}/details`)}
                            title="View full details"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate(`/projects/${project.id}/edit`)}
                            title="Edit project"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteId(project.id)}
                            title="Delete project"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the project and remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}