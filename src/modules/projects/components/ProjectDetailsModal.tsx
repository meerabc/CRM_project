import { Project, ProjectStatus } from "@/types/project";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Calendar, 
  User, 
  DollarSign, 
  Building2, 
  TrendingUp,
  Pencil 
} from "lucide-react";

interface ProjectDetailsModalProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
  onEdit: (project: Project) => void;
}

const statusConfig = {
  [ProjectStatus.DESIGN]: { label: "Design", variant: "secondary" as const },
  [ProjectStatus.PERMIT_REQUEST]: { label: "Permit Request", variant: "outline" as const },
  [ProjectStatus.UNDER_CONSTRUCTION]: { label: "Under Construction", variant: "default" as const },
  [ProjectStatus.OCCUPANCY]: { label: "Occupancy", variant: "default" as const },
};

export default function ProjectDetailsModal({
  project,
  open,
  onClose,
  onEdit,
}: ProjectDetailsModalProps) {
  if (!project) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-col items-start justify-start sm:flex-row gap-2 sm:gap-0 sm:justify-between">
            <div className='text-left'>
              <DialogTitle className="text-2xl">{project.name}</DialogTitle>
              <DialogDescription className="mt-2">
                Complete project details and information
              </DialogDescription>
            </div>
            <Badge variant={statusConfig[project.status].variant} className="sm:ml-4 self-end sm:self-auto">
              {statusConfig[project.status].label}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Location & Manager */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 mt-0.5">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{project.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/10 mt-0.5">
                <User className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Project Manager</p>
                <p className="font-medium">{project.manager}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Timeline */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-blue-50 mt-0.5">
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Start Date</p>
                <p className="font-medium">{formatDate(project.startDate)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-purple-50 mt-0.5">
                <Calendar className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">End Date</p>
                <p className="font-medium">{formatDate(project.endDate)}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Financial & Units */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-green-50 mt-0.5">
                <DollarSign className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Budget</p>
                <p className="font-semibold text-lg">{formatCurrency(project.budget)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 mt-0.5">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Total Units</p>
                <p className="font-semibold text-lg">{project.units}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/10 mt-0.5">
                <TrendingUp className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Completion</p>
                <p className="font-semibold text-lg">{project.completion}%</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Project Progress</span>
              <span className="font-medium">{project.completion}%</span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${project.completion}%` }}
              />
            </div>
          </div>

          {/* Description */}
          {project.description && (
            <>
              <Separator />
              <div>
                <p className="text-sm font-medium mb-2">Description</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </>
          )}

          {/* Timestamps */}
          <Separator />
          <div className="grid gap-2 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Created:</span>
              <span>{formatDate(project.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated:</span>
              <span>{formatDate(project.updatedAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={() => onEdit(project)} className="bg-primary hover:bg-primary/90">
            <Pencil className="h-4 w-4 mr-2" />
            Edit Project
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
