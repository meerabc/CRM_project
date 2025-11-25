export type SiteStatus = 
  | "PLANNING"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "DELAYED";

export interface Site {
  id: string;
  projectName: string;
  status: SiteStatus;
  endDate: string;
  timelineVariance: number; // days, negative = delayed, positive = ahead
  supervisorName: string;
  supervisorId: string;
  startDate: string;
  budget: number;
  actualSpend: number;
  workProgress: number; // percentage
  complianceStatus: "OK" | "WARNING" | "CRITICAL";
  upcomingDeadlines: number;
  
  // Extended fields from unified project
  address?: string;
  projectType?: "new-build" | "renovation" | "conversion";
  projectCode?: string;
  developer?: string;
  generalContractor?: string;
  safetyCoordinator?: string;
  description?: string;
  realEstateAgency?: string;
  burnRate?: number;
  forecastedCompletion?: string;
  budgetUsedPercent?: number;
  missingDocuments?: number;
  openIssues?: number;
}

export interface SiteFilters {
  status?: SiteStatus[];
  supervisor?: string[];
  search?: string;
}
