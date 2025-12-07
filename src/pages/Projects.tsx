import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Project, ProjectFilters } from "@/types/project";
import { projectService } from "@/services/projectService";
import ProjectTable from "@/modules/projects/components/ProjectTable";
import ProjectDetailsModal from "@/modules/projects/components/ProjectDetailsModal";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [managers, setManagers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filters, setFilters] = useState<ProjectFilters>({});
  const { toast } = useToast();

  // Fetch projects and managers
  const fetchData = async (currentFilters: ProjectFilters = {}) => {
    try {
      setLoading(true);
      const [projectsData, managersData] = await Promise.all([
        projectService.getProjects(currentFilters),
        projectService.getManagers(),
      ]);
      setProjects(projectsData);
      setManagers(managersData);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      toast({
        title: "Error",
        description: "Failed to load projects. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle filter changes
  const handleFilterChange = (newFilters: ProjectFilters) => {
    setFilters(newFilters);
    fetchData(newFilters);
  };


  // Handle delete project
  const handleDeleteProject = async (id: string) => {
    try {
      await projectService.deleteProject(id);
      toast({
        title: "Success",
        description: "Project deleted successfully!",
      });
      fetchData(filters);
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast({
        title: "Error",
        description: "Failed to delete project. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Handle view project details
  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
    setDetailsOpen(true);
  };

  // Handle new project - navigate to create page
  const handleNewProject = () => {
    navigate("/projects/new");
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-4 w-96 mt-2" />
          </div>
          <Skeleton className="h-10 w-36" />
        </div>
        <div className="space-y-4">
          <div className="flex gap-4">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-[180px]" />
            <Skeleton className="h-10 w-[200px]" />
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-1">
            Manage your construction projects and track progress
          </p>
        </div>       
        <Button onClick={handleNewProject} className="bg-primary hover:bg-primary/90 self-end sm:self-auto">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Project Table */}
      <ProjectTable
        projects={projects}
        managers={managers}
        onView={handleViewProject}
        onEdit={() => {}}
        onDelete={handleDeleteProject}
        onFilterChange={handleFilterChange}
      />

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        open={detailsOpen}
        onClose={() => {
          setDetailsOpen(false);
          setSelectedProject(null);
        }}
        onEdit={(project) => navigate(`/projects/${project.id}/edit`)}
      />
    </div>
  );
}