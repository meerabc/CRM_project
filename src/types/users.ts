export type UserRole = 
  | 'DEVELOPER' 
  | 'AGENT' 
  | 'CUSTOMER' 
  | 'CONSTRUCTION_SUPERVISOR' 
  | 'FINANCE_CFO' 
  | 'MARKETING_MANAGER' 
  | 'ADMIN';

export type ModuleKey = 
  | 'sales'
  | 'constructionManagement'
  | 'marketingAutomation'
  | 'companyEconomics'
  | 'portfolioKPIs'
  | 'hrProductivity'
  | 'settings';

export type FeatureKey =
  // Sales features
  | 'projects' | 'units' | 'pipelines' | 'clients'
  | 'activities' | 'commissions' | 'publicProjectPage' 
  | 'configureCapitolato' | 'media'
  // Construction Management features
  | 'sitesOverview' | 'workPlanning' | 'projectEconomics'
  | 'documentsCompliance' | 'siteSupervision' | 'variants'
  | 'criticalEvents'
  // Marketing & Automation features
  | 'socialCalendar' | 'emailCampaigns' | 'funnels'
  | 'websitesLanding' | 'aiAgents' | 'automations'
  | 'marketingAnalytics'
  // Company Economics features
  | 'movementsHub' | 'fixedCosts' | 'loansFinancing'
  | 'treasuryCashflow' | 'managementControl'
  // Portfolio & KPIs features
  | 'portfolioKPIs' | 'operationsKPIs' | 'commercialKPIs'
  // HR & Productivity features
  | 'hrResources' | 'hrAssignments' | 'hrProductivityDashboard'
  // Settings features
  | 'userManagement' | 'systemSettings';

export type ModuleAccess = {
  module: ModuleKey;
  enabled: boolean;
};

export type Permission = {
  feature: FeatureKey;
  view: boolean;
  create?: boolean;
  edit?: boolean;
  del?: boolean;
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: UserRole;
  moduleAccess: ModuleAccess[];
  permissions: Permission[];
  assignedProjectIds?: string[];
  assignedUnitIds?: string[];
  assignedSiteIds?: string[];
  assignedDepartments?: string[];
  status: 'INVITED' | 'ACTIVE' | 'DISABLED';
  invitedAt?: string;
  lastLoginAt?: string;
  notifications?: { [key: string]: boolean };
};

export const MODULE_LABELS: Record<ModuleKey, string> = {
  sales: 'Sales',
  constructionManagement: 'Construction Management',
  marketingAutomation: 'Marketing & Automation',
  companyEconomics: 'Company Economics',
  portfolioKPIs: 'Portfolio & KPIs',
  hrProductivity: 'HR & Productivity',
  settings: 'Settings'
};

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  // Sales
  projects: 'Projects',
  units: 'Units',
  pipelines: 'Pipelines',
  clients: 'Clients',
  activities: 'Activities',
  commissions: 'Commissions',
  publicProjectPage: 'Public Project Page',
  configureCapitolato: 'Configure Capitolato',
  media: 'Media',
  // Construction Management
  sitesOverview: 'Sites Overview',
  workPlanning: 'Work Planning',
  projectEconomics: 'Project Economics',
  documentsCompliance: 'Documents & Compliance',
  siteSupervision: 'Site Supervision',
  variants: 'Variants / ODS / SAL',
  criticalEvents: 'Critical Events Log',
  // Marketing & Automation
  socialCalendar: 'Social Calendar',
  emailCampaigns: 'Email Campaigns',
  funnels: 'Funnels',
  websitesLanding: 'Websites & Landing Pages',
  aiAgents: 'AI Agents',
  automations: 'Automations',
  marketingAnalytics: 'Marketing Analytics',
  // Company Economics
  movementsHub: 'Movements Hub',
  fixedCosts: 'Fixed Costs',
  loansFinancing: 'Loans & Financing',
  treasuryCashflow: 'Treasury & Cashflow',
  managementControl: 'Management Control',
  // Portfolio & KPIs
  portfolioKPIs: 'Portfolio KPIs',
  operationsKPIs: 'Operations KPIs',
  commercialKPIs: 'Commercial KPIs',
  // HR & Productivity
  hrResources: 'Resources',
  hrAssignments: 'Assignments',
  hrProductivityDashboard: 'Productivity Dashboard',
  // Settings
  userManagement: 'User Management',
  systemSettings: 'System Settings'
};

export const FEATURE_MODULE_MAP: Record<FeatureKey, ModuleKey> = {
  // Sales
  projects: 'sales',
  units: 'sales',
  pipelines: 'sales',
  clients: 'sales',
  activities: 'sales',
  commissions: 'sales',
  publicProjectPage: 'sales',
  configureCapitolato: 'sales',
  media: 'sales',
  // Construction Management
  sitesOverview: 'constructionManagement',
  workPlanning: 'constructionManagement',
  projectEconomics: 'constructionManagement',
  documentsCompliance: 'constructionManagement',
  siteSupervision: 'constructionManagement',
  variants: 'constructionManagement',
  criticalEvents: 'constructionManagement',
  // Marketing & Automation
  socialCalendar: 'marketingAutomation',
  emailCampaigns: 'marketingAutomation',
  funnels: 'marketingAutomation',
  websitesLanding: 'marketingAutomation',
  aiAgents: 'marketingAutomation',
  automations: 'marketingAutomation',
  marketingAnalytics: 'marketingAutomation',
  // Company Economics
  movementsHub: 'companyEconomics',
  fixedCosts: 'companyEconomics',
  loansFinancing: 'companyEconomics',
  treasuryCashflow: 'companyEconomics',
  managementControl: 'companyEconomics',
  // Portfolio & KPIs
  portfolioKPIs: 'portfolioKPIs',
  operationsKPIs: 'portfolioKPIs',
  commercialKPIs: 'portfolioKPIs',
  // HR & Productivity
  hrResources: 'hrProductivity',
  hrAssignments: 'hrProductivity',
  hrProductivityDashboard: 'hrProductivity',
  // Settings
  userManagement: 'settings',
  systemSettings: 'settings'
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  DEVELOPER: 'Full platform access - can see and manage everything',
  AGENT: 'Scoped by assigned projects/units - typical sales features enabled',
  CUSTOMER: 'Strictly read-only on assigned items + public project page',
  CONSTRUCTION_SUPERVISOR: 'Access to construction management and site supervision',
  FINANCE_CFO: 'Full access to economics, treasury, and financial reporting',
  MARKETING_MANAGER: 'Full access to marketing, automation, and campaigns',
  ADMIN: 'Administrative access with user management capabilities'
};
