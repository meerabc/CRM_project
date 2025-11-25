import { z } from "zod";

// Project status enum
export const ProjectStatus = {
  DESIGN: "design",
  PERMIT_REQUEST: "permit-request",
  UNDER_CONSTRUCTION: "under-construction",
  OCCUPANCY: "occupancy",
} as const;

export type ProjectStatusType = typeof ProjectStatus[keyof typeof ProjectStatus];

// Validation schema
export const projectFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Project name is required" })
    .max(100, { message: "Project name must be less than 100 characters" }),
  location: z
    .string()
    .trim()
    .min(1, { message: "Location is required" })
    .max(200, { message: "Location must be less than 200 characters" }),
  status: z.enum([
    ProjectStatus.DESIGN,
    ProjectStatus.PERMIT_REQUEST,
    ProjectStatus.UNDER_CONSTRUCTION,
    ProjectStatus.OCCUPANCY,
  ]),
  startDate: z.string().min(1, { message: "Start date is required" }),
  endDate: z.string().min(1, { message: "End date is required" }),
  manager: z
    .string()
    .trim()
    .min(1, { message: "Manager is required" })
    .max(100, { message: "Manager name must be less than 100 characters" }),
  units: z
    .number()
    .int()
    .min(1, { message: "Units must be at least 1" })
    .max(10000, { message: "Units must be less than 10000" }),
  budget: z
    .number()
    .min(0, { message: "Budget must be positive" })
    .max(1000000000, { message: "Budget must be less than 1 billion" }),
  description: z
    .string()
    .trim()
    .max(1000, { message: "Description must be less than 1000 characters" })
    .optional(),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;

// Project media types
export interface VirtualMediaItem {
  id: string;
  title: string;
  url: string;
  thumb?: string;
  description?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  url: string;
  type: "pdf" | "image";
}

export interface ProjectMedia {
  renders?: string[];
  virtualMedia?: VirtualMediaItem[];
  documents?: DocumentItem[];
}

// Assigned user with permissions
export interface AssignedUser {
  userId: string;
  name: string;
  role: string;
  canEdit: boolean;
}

// Unit creation input
export interface UnitCreateInput {
  code: string;
  floor: number;
  surface: number;
  basePrice: number;
  capitolatoId?: string;
  chosenOptions?: Array<{ groupId: string; optionId: string }>;
  assets?: {
    floorplanUrl?: string;
    configuratorUrl?: string;
    virtualTourUrl?: string;
    interactivePlanUrl?: string;
  };
}

// Project creation input (extended for construction wizard)
export interface ProjectCreateInput {
  name: string;
  location: string;
  status: ProjectStatusType;
  manager: string;
  startDate: string;
  endDate: string;
  units: number;
  budget: number;
  description?: string;
  assignedUsers?: AssignedUser[];
  defaultCapitolatoId?: string;
  unitsList?: UnitCreateInput[];
  
  // Construction-specific fields
  projectType?: "new-build" | "renovation" | "conversion";
  commercialDescription?: string;
  visibleToSales?: boolean;
  developer?: string;
  generalContractor?: string;
  safetyCoordinator?: string;
  realEstateAgency?: string;
  assignedAgents?: string[];
  marginTarget?: number;
  financingType?: string;
  costBreakdown?: { category: string; amount: number }[];
  salFrequency?: string;
  reportingFrequency?: string;
  workPhases?: {
    name: string;
    subPhases: { name: string; startDate: string; endDate: string }[];
  }[];
  
  // Media fields
  renders?: string[];
  virtualTours?: string[];
  brochures?: string[];
  
  // Operational rules
  mandatoryVisitRegistration?: boolean;
  safetyChecklist?: string[];
  automaticAlerts?: {
    delays: boolean;
    overbudget: boolean;
    expiredDocs: boolean;
  };
  permissions?: {
    technical: string[];
    economic: string[];
    sales: string[];
  };
}

// Project interface with all fields
export interface Project extends ProjectFormData {
  id: string;
  completion: number;
  createdAt: string;
  updatedAt: string;
  assignedUsers?: AssignedUser[];
  defaultCapitolatoId?: string;
  totalUnits?: number;
  soldUnits?: number;
  websiteUrl?: string;
  landingPageUrl?: string;
  projectGallery?: string[];
  projectBrochure?: string;
  media?: ProjectMedia;
  
  // Construction-specific fields
  projectType?: "new-build" | "renovation" | "conversion";
  commercialDescription?: string;
  visibleToSales?: boolean;
  developer?: string;
  generalContractor?: string;
  safetyCoordinator?: string;
  realEstateAgency?: string;
  assignedAgents?: string[];
  marginTarget?: number;
  financingType?: string;
  costBreakdown?: { category: string; amount: number }[];
  salFrequency?: string;
  reportingFrequency?: string;
  workPhases?: {
    name: string;
    subPhases: { name: string; startDate: string; endDate: string }[];
  }[];
  mandatoryVisitRegistration?: boolean;
  safetyChecklist?: string[];
  automaticAlerts?: {
    delays: boolean;
    overbudget: boolean;
    expiredDocs: boolean;
  };
  permissions?: {
    technical: string[];
    economic: string[];
    sales: string[];
  };
}

// Filter interface
export interface ProjectFilters {
  status?: ProjectStatusType;
  manager?: string;
  search?: string;
}
