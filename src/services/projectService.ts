import { Project, ProjectFormData, ProjectFilters, ProjectStatus } from "@/types/project";
import { ProjectPipelineSummary, UnitsStatusSummary, PipelineStage, UnitStatus } from "@/types/unit";
import { unitsService } from "./unitsService";
import loggiaLiving2Render from "@/assets/renders/loggia-living-2.jpg";
import loggiaMaster2Render from "@/assets/renders/loggia-master-2.jpg";
import livingInteriorRender from "@/assets/renders/living-interior.jpg";
import kitchenDiningRender from "@/assets/renders/kitchen-dining.jpg";
import bedroom2Render from "@/assets/renders/bedroom-2.jpg";
import balconyTerraceRender from "@/assets/renders/balcony-terrace.jpg";

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data storage
let mockProjects: Project[] = [
  {
    id: "1",
    name: "Sunset Heights Residences",
    location: "Downtown District, Manhattan",
    status: ProjectStatus.UNDER_CONSTRUCTION,
    startDate: "2024-01-15",
    endDate: "2025-06-30",
    manager: "Sarah Mitchell",
    units: 48,
    budget: 12500000,
    completion: 65,
    description: "Luxury residential complex with modern amenities and panoramic city views.",
    createdAt: "2023-12-01T10:00:00Z",
    updatedAt: "2024-10-15T14:30:00Z",
    totalUnits: 48,
    soldUnits: 31,
    websiteUrl: "https://sunsetheights.example.com",
    landingPageUrl: "https://landing.sunsetheights.example.com",
    media: {
      renders: [
        loggiaLiving2Render,
        loggiaMaster2Render,
        livingInteriorRender,
        kitchenDiningRender,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
  {
    id: "2",
    name: "Ocean View Apartments",
    location: "Coastal Area, Miami Beach",
    status: ProjectStatus.UNDER_CONSTRUCTION,
    startDate: "2024-03-10",
    endDate: "2025-12-20",
    manager: "Michael Torres",
    units: 32,
    budget: 8900000,
    completion: 42,
    description: "Beachfront apartments with state-of-the-art facilities and ocean access.",
    createdAt: "2024-02-05T09:00:00Z",
    updatedAt: "2024-10-20T11:15:00Z",
    totalUnits: 32,
    soldUnits: 13,
    media: {
      renders: [
        bedroom2Render,
        balconyTerraceRender,
        kitchenDiningRender,
        livingInteriorRender,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
  {
    id: "3",
    name: "Villa Royale",
    location: "Suburban Zone, Westchester",
    status: ProjectStatus.DESIGN,
    startDate: "2024-05-01",
    endDate: "2026-03-15",
    manager: "Jennifer Lee",
    units: 12,
    budget: 15200000,
    completion: 15,
    description: "Exclusive villa community with private gardens and premium finishes.",
    createdAt: "2024-04-10T08:30:00Z",
    updatedAt: "2024-10-18T16:45:00Z",
    totalUnits: 12,
    soldUnits: 0,
    media: {
      renders: [
        livingInteriorRender,
        loggiaLiving2Render,
        bedroom2Render,
        balconyTerraceRender,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
  {
    id: "4",
    name: "Downtown Lofts",
    location: "Central Business District, Chicago",
    status: ProjectStatus.UNDER_CONSTRUCTION,
    startDate: "2023-09-20",
    endDate: "2024-11-30",
    manager: "David Chen",
    units: 64,
    budget: 18700000,
    completion: 88,
    description: "Industrial-style lofts in the heart of downtown with modern conveniences.",
    createdAt: "2023-08-15T12:00:00Z",
    updatedAt: "2024-10-25T10:20:00Z",
    totalUnits: 64,
    soldUnits: 56,
    websiteUrl: "https://downtownlofts.example.com",
    landingPageUrl: "https://landing.downtownlofts.example.com",
    media: {
      renders: [
        kitchenDiningRender,
        loggiaMaster2Render,
        loggiaLiving2Render,
        bedroom2Render,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
  {
    id: "5",
    name: "Green Valley Estates",
    location: "Suburban Area, Portland",
    status: ProjectStatus.OCCUPANCY,
    startDate: "2023-01-10",
    endDate: "2024-08-30",
    manager: "Emily Rodriguez",
    units: 28,
    budget: 7500000,
    completion: 100,
    description: "Eco-friendly residential development with sustainable features.",
    createdAt: "2022-12-01T10:00:00Z",
    updatedAt: "2024-09-01T09:00:00Z",
    totalUnits: 28,
    soldUnits: 28,
    media: {
      renders: [
        balconyTerraceRender,
        livingInteriorRender,
        kitchenDiningRender,
        loggiaMaster2Render,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
  {
    id: "6",
    name: "Skyline Towers",
    location: "Metropolitan Area, San Francisco",
    status: ProjectStatus.PERMIT_REQUEST,
    startDate: "2024-02-15",
    endDate: "2025-10-30",
    manager: "Robert Williams",
    units: 120,
    budget: 45000000,
    completion: 25,
    description: "High-rise twin towers with luxury amenities and smart home technology.",
    createdAt: "2024-01-10T11:00:00Z",
    updatedAt: "2024-09-15T14:30:00Z",
    totalUnits: 120,
    soldUnits: 0,
    media: {
      renders: [
        loggiaLiving2Render,
        bedroom2Render,
        balconyTerraceRender,
        livingInteriorRender,
      ],
      virtualMedia: [
        {
          id: "vm1",
          title: "Virtual Tour - Main Residence",
          url: "https://storage.net-fs.com/hosting/7845721/31/",
          description: "360° immersive walkthrough",
        },
        {
          id: "vm2",
          title: "Virtual Tour - Amenities",
          url: "https://storage.net-fs.com/hosting/7845721/30",
          description: "Explore common areas",
        },
      ],
      documents: [
        {
          id: "doc1",
          title: "Floor Planning - Phase 1",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf",
          type: "pdf",
        },
        {
          id: "doc2",
          title: "Floor Planning - Phase 2",
          url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf",
          type: "pdf",
        },
      ],
    },
  },
];

// Generate unique ID
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Mocked API service
export const projectService = {
  /**
   * Get all projects with optional filters
   */
  async getProjects(filters?: ProjectFilters): Promise<Project[]> {
    await delay(400);
    
    let filtered = [...mockProjects];

    if (filters?.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }

    if (filters?.manager) {
      filtered = filtered.filter(p => 
        p.manager.toLowerCase().includes(filters.manager!.toLowerCase())
      );
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.location.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search)
      );
    }

    return filtered.sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  },

  /**
   * Get a single project by ID
   */
  async getProjectById(id: string): Promise<Project | null> {
    await delay(300);
    const project = mockProjects.find(p => p.id === id);
    return project || null;
  },

  /**
   * Create a new project (supports both simple form data and extended wizard data)
   */
  async createProject(data: ProjectFormData | any): Promise<Project> {
    await delay(500);
    
    // Map wizard data to project structure
    const projectData: any = {
      name: data.name || data.projectName,
      location: data.location || data.address,
      status: data.status || data.projectStatus || ProjectStatus.DESIGN,
      manager: data.manager || data.projectManager,
      startDate: data.startDate,
      endDate: data.endDate,
      units: data.units || data.totalUnits || 0,
      budget: data.budget || data.totalBudget || 0,
      description: data.description || data.commercialDescription,
    };

    const newProject: Project = {
      ...projectData,
      id: generateId(),
      completion: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      totalUnits: projectData.units,
      soldUnits: 0,
      
      // Extended construction fields
      projectType: data.projectType,
      commercialDescription: data.commercialDescription,
      visibleToSales: data.visibleToSales,
      developer: data.developer,
      generalContractor: data.generalContractor,
      safetyCoordinator: data.safetyCoordinator,
      realEstateAgency: data.realEstateAgency,
      assignedAgents: data.assignedAgents,
      marginTarget: data.marginTarget,
      financingType: data.financingType,
      costBreakdown: data.costBreakdown,
      salFrequency: data.salFrequency,
      reportingFrequency: data.reportingFrequency,
      workPhases: data.workPhases,
      mandatoryVisitRegistration: data.mandatoryVisitRegistration,
      safetyChecklist: data.safetyChecklist,
      automaticAlerts: data.automaticAlerts,
      permissions: data.permissions,
      assignedUsers: data.assignedUsers,
      defaultCapitolatoId: data.defaultCapitolatoId,
      
      // Media from wizard
      media: {
        renders: data.renders || [],
        virtualMedia: data.virtualTours?.map((url: string, idx: number) => ({
          id: `vt-${idx}`,
          title: `Virtual Tour ${idx + 1}`,
          url,
          thumb: "/placeholder.svg",
        })) || [],
        documents: data.brochures?.map((url: string, idx: number) => ({
          id: `br-${idx}`,
          title: `Brochure ${idx + 1}`,
          url,
          type: "pdf" as const,
        })) || [],
      },
      projectGallery: data.renders || [],
    };

    mockProjects.push(newProject);
    
    // Create units if provided
    if (data.units && Array.isArray(data.units) && data.units.length > 0) {
      await this.bulkUpsertUnits(newProject.id, data.units);
    }
    
    return newProject;
  },

  /**
   * Update an existing project
   */
  async updateProject(id: string, data: Partial<ProjectFormData>): Promise<Project> {
    await delay(500);
    
    const index = mockProjects.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error("Project not found");
    }

    mockProjects[index] = {
      ...mockProjects[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return mockProjects[index];
  },

  /**
   * Delete a project
   */
  async deleteProject(id: string): Promise<void> {
    await delay(400);
    
    const index = mockProjects.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error("Project not found");
    }

    mockProjects.splice(index, 1);
  },

  /**
   * Get unique managers for filter dropdown
   */
  async getManagers(): Promise<string[]> {
    await delay(200);
    const managers = [...new Set(mockProjects.map(p => p.manager))];
    return managers.sort();
  },

  /**
   * Get project pipeline summary (for charts)
   */
  async getProjectPipelineSummary(projectId: string): Promise<ProjectPipelineSummary> {
    await delay(300);
    
    const units = await unitsService.listUnits(projectId);
    
    const summary: ProjectPipelineSummary = {
      contact: units.filter(u => u.currentStage === PipelineStage.CONTACT).length,
      visit: units.filter(u => u.currentStage === PipelineStage.VISIT).length,
      offer: units.filter(u => u.currentStage === PipelineStage.OFFER).length,
      contract: units.filter(u => u.currentStage === PipelineStage.CONTRACT).length,
      closed: units.filter(u => u.currentStage === PipelineStage.CLOSED).length,
    };

    return summary;
  },

  /**
   * Get units status summary (for charts)
   */
  async getUnitsStatusSummary(projectId: string): Promise<UnitsStatusSummary> {
    await delay(300);
    
    const units = await unitsService.listUnits(projectId);
    
    const summary: UnitsStatusSummary = {
      available: units.filter(u => u.status === UnitStatus.AVAILABLE).length,
      reserved: units.filter(u => u.status === UnitStatus.RESERVED).length,
      sold: units.filter(u => u.status === UnitStatus.SOLD).length,
    };

    return summary;
  },

  /**
   * Get assignable users for permissions
   */
  async listAssignableUsers() {
    await delay(200);
    return [
      { userId: "u1", name: "Anna Bianchi", role: "Agency Owner", canEdit: true },
      { userId: "u2", name: "Marco Rossi", role: "Agent", canEdit: false },
      { userId: "u3", name: "Sofia Conti", role: "Agent", canEdit: false },
      { userId: "u4", name: "Luca Moretti", role: "Agent", canEdit: false },
      { userId: "u5", name: "Giulia Ferrari", role: "Viewer", canEdit: false },
    ];
  },

  /**
   * Bulk upsert units for a project (mock)
   */
  async bulkUpsertUnits(projectId: string, units: any[]) {
    await delay(400);
    // Mock implementation - in real app would sync with unitsService
    console.log(`Bulk upsert ${units.length} units for project ${projectId}`);
    return { success: true, count: units.length };
  },
};
