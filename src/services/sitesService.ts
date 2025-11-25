import { Site, SiteFilters, SiteStatus } from "@/types/site";
import { projectService } from "./projectService";
import { Project, ProjectStatus } from "@/types/project";

// Map ProjectStatus to SiteStatus
const mapProjectStatusToSiteStatus = (status: string): SiteStatus => {
  const statusMap: Record<string, SiteStatus> = {
    [ProjectStatus.DESIGN]: "PLANNING",
    [ProjectStatus.PERMIT_REQUEST]: "PLANNING",
    [ProjectStatus.UNDER_CONSTRUCTION]: "IN_PROGRESS",
    [ProjectStatus.OCCUPANCY]: "COMPLETED",
  };
  return statusMap[status] || "IN_PROGRESS";
};

// Map Project to Site for construction views
const mapProjectToSite = (project: Project): Site => {
  const actualSpend = project.budget ? Math.floor(project.budget * (project.completion || 0) / 100) : 0;
  const budgetUsedPercent = project.budget ? Math.round((actualSpend / project.budget) * 100) : 0;
  const burnRate = project.budget ? Math.floor(project.budget / 12) : 0; // Mock monthly burn rate
  
  // Calculate timeline variance (mock for now)
  const startDate = new Date(project.startDate);
  const endDate = new Date(project.endDate);
  const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const expectedProgress = Math.min(100, Math.floor(((Date.now() - startDate.getTime()) / (endDate.getTime() - startDate.getTime())) * 100));
  const timelineVariance = Math.floor((project.completion || 0) - expectedProgress);
  
  return {
    id: project.id,
    projectName: project.name,
    status: mapProjectStatusToSiteStatus(project.status),
    endDate: project.endDate,
    timelineVariance,
    supervisorName: project.manager,
    supervisorId: `supervisor-${project.id}`,
    startDate: project.startDate,
    budget: project.budget || 0,
    actualSpend,
    workProgress: project.completion || 0,
    complianceStatus: timelineVariance < -10 ? "CRITICAL" : timelineVariance < 0 ? "WARNING" : "OK",
    upcomingDeadlines: Math.floor(Math.random() * 5) + 1,
    
    // Extended fields from project
    address: project.location,
    projectType: project.projectType,
    projectCode: `PRJ-${project.id.substring(0, 8).toUpperCase()}`,
    developer: project.developer,
    generalContractor: project.generalContractor,
    safetyCoordinator: project.safetyCoordinator,
    description: project.description || project.commercialDescription,
    realEstateAgency: project.realEstateAgency,
    burnRate,
    forecastedCompletion: project.endDate,
    budgetUsedPercent,
    missingDocuments: 3,
    openIssues: 5,
  };
};

export async function getSites(filters?: SiteFilters): Promise<Site[]> {
  // Get all projects and map to sites
  const projectFilters: any = {};
  
  if (filters?.search) {
    projectFilters.search = filters.search;
  }
  
  const projects = await projectService.getProjects(projectFilters);
  let sites = projects.map(mapProjectToSite);
  
  // Apply site-specific filters
  if (filters?.status && filters.status.length > 0) {
    sites = sites.filter((site) => filters.status!.includes(site.status));
  }
  
  if (filters?.supervisor && filters.supervisor.length > 0) {
    sites = sites.filter((site) => filters.supervisor!.includes(site.supervisorId));
  }
  
  return sites;
}

export async function getSiteById(id: string): Promise<Site | null> {
  const project = await projectService.getProjectById(id);
  if (!project) return null;
  return mapProjectToSite(project);
}
