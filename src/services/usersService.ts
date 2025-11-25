import { User, UserRole, Permission, ModuleAccess, ModuleKey } from '@/types/users';

// Mock data storage
let mockUsers: User[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@tecma.dev',
    phone: '+39 333 1234567',
    role: 'DEVELOPER',
    moduleAccess: [
      { module: 'sales', enabled: true },
      { module: 'constructionManagement', enabled: true },
      { module: 'marketingAutomation', enabled: true },
      { module: 'companyEconomics', enabled: true },
      { module: 'portfolioKPIs', enabled: true },
      { module: 'hrProductivity', enabled: true },
      { module: 'settings', enabled: true }
    ],
    permissions: [
      { feature: 'projects', view: true, create: true, edit: true, del: true },
      { feature: 'units', view: true, create: true, edit: true, del: true },
      { feature: 'pipelines', view: true, create: true, edit: true, del: true },
      { feature: 'clients', view: true, create: true, edit: true, del: true },
      { feature: 'activities', view: true, create: true, edit: true, del: true },
      { feature: 'commissions', view: true, create: true, edit: true, del: true },
      { feature: 'publicProjectPage', view: true, create: true, edit: true, del: true },
      { feature: 'configureCapitolato', view: true, create: true, edit: true, del: true },
      { feature: 'media', view: true, create: true, edit: true, del: true },
      { feature: 'userManagement', view: true, create: true, edit: true, del: true },
      { feature: 'systemSettings', view: true, create: true, edit: true, del: true }
    ],
    assignedProjectIds: [],
    assignedUnitIds: [],
    assignedSiteIds: [],
    assignedDepartments: [],
    status: 'ACTIVE',
    lastLoginAt: '2025-01-15T10:30:00Z',
    notifications: {
      salesNotifications: true,
      constructionProgress: true,
      documentRequests: true,
      financeAlerts: true,
      marketingStatus: true,
      hrChanges: true
    }
  },
  {
    id: '2',
    firstName: 'Maria',
    lastName: 'Rossi',
    email: 'maria.rossi@tecma.dev',
    phone: '+39 333 2345678',
    role: 'AGENT',
    moduleAccess: [
      { module: 'sales', enabled: true },
      { module: 'constructionManagement', enabled: false },
      { module: 'marketingAutomation', enabled: false },
      { module: 'companyEconomics', enabled: false },
      { module: 'portfolioKPIs', enabled: false },
      { module: 'hrProductivity', enabled: false },
      { module: 'settings', enabled: false }
    ],
    permissions: [
      { feature: 'projects', view: true, create: false, edit: false, del: false },
      { feature: 'units', view: true, create: false, edit: true, del: false },
      { feature: 'pipelines', view: true, create: true, edit: true, del: false },
      { feature: 'clients', view: true, create: true, edit: true, del: false },
      { feature: 'activities', view: true, create: true, edit: true, del: false },
      { feature: 'commissions', view: true, create: false, edit: false, del: false },
      { feature: 'publicProjectPage', view: true, create: false, edit: false, del: false },
      { feature: 'media', view: true, create: true, edit: true, del: false }
    ],
    assignedProjectIds: ['1', '2'],
    assignedUnitIds: ['101', '102', '103'],
    assignedSiteIds: ['site-1'],
    assignedDepartments: ['Sales'],
    status: 'ACTIVE',
    lastLoginAt: '2025-01-15T09:15:00Z',
    notifications: {
      salesNotifications: true,
      constructionProgress: false,
      documentRequests: false
    }
  },
  {
    id: '3',
    firstName: 'Paolo',
    lastName: 'Bianchi',
    email: 'paolo.bianchi@tecma.dev',
    phone: '+39 333 3456789',
    role: 'AGENT',
    moduleAccess: [
      { module: 'sales', enabled: true },
      { module: 'constructionManagement', enabled: false },
      { module: 'marketingAutomation', enabled: false },
      { module: 'companyEconomics', enabled: false },
      { module: 'portfolioKPIs', enabled: false },
      { module: 'hrProductivity', enabled: false },
      { module: 'settings', enabled: false }
    ],
    permissions: [
      { feature: 'projects', view: true, create: false, edit: false, del: false },
      { feature: 'units', view: true, create: false, edit: true, del: false },
      { feature: 'pipelines', view: true, create: true, edit: true, del: false },
      { feature: 'clients', view: true, create: true, edit: true, del: false },
      { feature: 'activities', view: true, create: true, edit: true, del: true }
    ],
    assignedProjectIds: ['3'],
    assignedUnitIds: ['301'],
    assignedSiteIds: [],
    assignedDepartments: ['Sales'],
    status: 'ACTIVE',
    lastLoginAt: '2025-01-14T16:45:00Z',
    notifications: {}
  },
  {
    id: '4',
    firstName: 'Laura',
    lastName: 'Verdi',
    email: 'laura.verdi@customer.com',
    role: 'CUSTOMER',
    moduleAccess: [
      { module: 'sales', enabled: true },
      { module: 'constructionManagement', enabled: false },
      { module: 'marketingAutomation', enabled: false },
      { module: 'companyEconomics', enabled: false },
      { module: 'portfolioKPIs', enabled: false },
      { module: 'hrProductivity', enabled: false },
      { module: 'settings', enabled: false }
    ],
    permissions: [
      { feature: 'projects', view: true, create: false, edit: false, del: false },
      { feature: 'units', view: true, create: false, edit: false, del: false },
      { feature: 'publicProjectPage', view: true, create: false, edit: false, del: false }
    ],
    assignedProjectIds: ['1'],
    assignedUnitIds: ['101'],
    assignedSiteIds: [],
    assignedDepartments: [],
    status: 'ACTIVE',
    lastLoginAt: '2025-01-13T14:20:00Z',
    notifications: {
      documentRequests: true
    }
  },
  {
    id: '5',
    firstName: 'Marco',
    lastName: 'Colombo',
    email: 'marco.colombo@tecma.dev',
    phone: '+39 333 4567890',
    role: 'AGENT',
    moduleAccess: [
      { module: 'sales', enabled: true },
      { module: 'constructionManagement', enabled: false },
      { module: 'marketingAutomation', enabled: false },
      { module: 'companyEconomics', enabled: false },
      { module: 'portfolioKPIs', enabled: false },
      { module: 'hrProductivity', enabled: false },
      { module: 'settings', enabled: false }
    ],
    permissions: [
      { feature: 'projects', view: true, create: false, edit: false, del: false },
      { feature: 'units', view: true, create: false, edit: true, del: false },
      { feature: 'pipelines', view: true, create: true, edit: true, del: false },
      { feature: 'clients', view: true, create: true, edit: true, del: false },
      { feature: 'activities', view: true, create: true, edit: true, del: false }
    ],
    assignedProjectIds: ['2', '3'],
    assignedUnitIds: ['201', '202', '301'],
    assignedSiteIds: ['site-2'],
    assignedDepartments: ['Sales'],
    status: 'INVITED',
    invitedAt: '2025-01-10T08:00:00Z',
    notifications: {}
  }
];

// User service functions
async function listUsers(query?: {
  search?: string;
  role?: UserRole;
  status?: string;
}): Promise<User[]> {
  let filtered = [...mockUsers];

  if (query?.search) {
    const search = query.search.toLowerCase();
    filtered = filtered.filter(u =>
      u.firstName.toLowerCase().includes(search) ||
      u.lastName.toLowerCase().includes(search) ||
      u.email.toLowerCase().includes(search)
    );
  }

  if (query?.role) {
    filtered = filtered.filter(u => u.role === query.role);
  }

  if (query?.status) {
    filtered = filtered.filter(u => u.status === query.status);
  }

  return new Promise(resolve => {
    setTimeout(() => resolve(filtered), 300);
  });
}

async function getUser(id: string): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === id);
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    }, 200);
  });
}

async function upsertUser(user: Partial<User>): Promise<User> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (user.id) {
        // Update existing user
        const index = mockUsers.findIndex(u => u.id === user.id);
        if (index !== -1) {
          mockUsers[index] = { ...mockUsers[index], ...user } as User;
          resolve(mockUsers[index]);
        }
      } else {
        // Create new user
        const newUser: User = {
          id: String(mockUsers.length + 1),
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          phone: user.phone,
          role: user.role || 'AGENT',
          moduleAccess: user.moduleAccess || getDefaultModuleAccess(user.role || 'AGENT'),
          permissions: user.permissions || getRoleDefaults(user.role || 'AGENT'),
          assignedProjectIds: user.assignedProjectIds || [],
          assignedUnitIds: user.assignedUnitIds || [],
          assignedSiteIds: user.assignedSiteIds || [],
          assignedDepartments: user.assignedDepartments || [],
          status: 'INVITED',
          invitedAt: new Date().toISOString(),
          notifications: user.notifications || {}
        };
        mockUsers.push(newUser);
        resolve(newUser);
      }
    }, 300);
  });
}

async function disableUser(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === id);
      if (user) {
        user.status = user.status === 'DISABLED' ? 'ACTIVE' : 'DISABLED';
      }
      resolve();
    }, 200);
  });
}

async function sendInvite(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === id);
      if (user) {
        user.status = 'INVITED';
        user.invitedAt = new Date().toISOString();
      }
      resolve();
    }, 300);
  });
}

function getDefaultModuleAccess(role: UserRole): ModuleAccess[] {
  const allModules: ModuleKey[] = [
    'sales',
    'constructionManagement',
    'marketingAutomation',
    'companyEconomics',
    'portfolioKPIs',
    'hrProductivity',
    'settings'
  ];

  switch (role) {
    case 'DEVELOPER':
    case 'ADMIN':
      return allModules.map(module => ({ module, enabled: true }));
    
    case 'AGENT':
      return [
        { module: 'sales', enabled: true },
        { module: 'constructionManagement', enabled: false },
        { module: 'marketingAutomation', enabled: false },
        { module: 'companyEconomics', enabled: false },
        { module: 'portfolioKPIs', enabled: false },
        { module: 'hrProductivity', enabled: false },
        { module: 'settings', enabled: false }
      ];
    
    case 'CUSTOMER':
      return [
        { module: 'sales', enabled: true },
        { module: 'constructionManagement', enabled: false },
        { module: 'marketingAutomation', enabled: false },
        { module: 'companyEconomics', enabled: false },
        { module: 'portfolioKPIs', enabled: false },
        { module: 'hrProductivity', enabled: false },
        { module: 'settings', enabled: false }
      ];
    
    case 'CONSTRUCTION_SUPERVISOR':
      return [
        { module: 'sales', enabled: false },
        { module: 'constructionManagement', enabled: true },
        { module: 'marketingAutomation', enabled: false },
        { module: 'companyEconomics', enabled: false },
        { module: 'portfolioKPIs', enabled: true },
        { module: 'hrProductivity', enabled: false },
        { module: 'settings', enabled: false }
      ];
    
    case 'FINANCE_CFO':
      return [
        { module: 'sales', enabled: false },
        { module: 'constructionManagement', enabled: false },
        { module: 'marketingAutomation', enabled: false },
        { module: 'companyEconomics', enabled: true },
        { module: 'portfolioKPIs', enabled: true },
        { module: 'hrProductivity', enabled: true },
        { module: 'settings', enabled: false }
      ];
    
    case 'MARKETING_MANAGER':
      return [
        { module: 'sales', enabled: false },
        { module: 'constructionManagement', enabled: false },
        { module: 'marketingAutomation', enabled: true },
        { module: 'companyEconomics', enabled: false },
        { module: 'portfolioKPIs', enabled: false },
        { module: 'hrProductivity', enabled: false },
        { module: 'settings', enabled: false }
      ];
    
    default:
      return allModules.map(module => ({ module, enabled: false }));
  }
}

function getRoleDefaults(role: UserRole): Permission[] {
  const fullAccess = { view: true, create: true, edit: true, del: true };
  const viewOnly = { view: true, create: false, edit: false, del: false };

  switch (role) {
    case 'DEVELOPER':
    case 'ADMIN':
      return [
        // Sales
        { feature: 'projects', ...fullAccess },
        { feature: 'units', ...fullAccess },
        { feature: 'pipelines', ...fullAccess },
        { feature: 'clients', ...fullAccess },
        { feature: 'activities', ...fullAccess },
        { feature: 'commissions', ...fullAccess },
        { feature: 'publicProjectPage', ...fullAccess },
        { feature: 'configureCapitolato', ...fullAccess },
        { feature: 'media', ...fullAccess },
        // Construction
        { feature: 'sitesOverview', ...fullAccess },
        { feature: 'workPlanning', ...fullAccess },
        { feature: 'projectEconomics', ...fullAccess },
        { feature: 'documentsCompliance', ...fullAccess },
        { feature: 'siteSupervision', ...fullAccess },
        { feature: 'variants', ...fullAccess },
        { feature: 'criticalEvents', ...fullAccess },
        // Marketing
        { feature: 'socialCalendar', ...fullAccess },
        { feature: 'emailCampaigns', ...fullAccess },
        { feature: 'funnels', ...fullAccess },
        { feature: 'websitesLanding', ...fullAccess },
        { feature: 'aiAgents', ...fullAccess },
        { feature: 'automations', ...fullAccess },
        { feature: 'marketingAnalytics', ...viewOnly },
        // Economics
        { feature: 'movementsHub', ...fullAccess },
        { feature: 'fixedCosts', ...fullAccess },
        { feature: 'loansFinancing', ...fullAccess },
        { feature: 'treasuryCashflow', ...fullAccess },
        { feature: 'managementControl', ...viewOnly },
        // Portfolio
        { feature: 'portfolioKPIs', ...viewOnly },
        { feature: 'operationsKPIs', ...viewOnly },
        { feature: 'commercialKPIs', ...viewOnly },
        // HR
        { feature: 'hrResources', ...fullAccess },
        { feature: 'hrAssignments', ...fullAccess },
        { feature: 'hrProductivityDashboard', ...viewOnly },
        // Settings
        { feature: 'userManagement', ...fullAccess },
        { feature: 'systemSettings', ...fullAccess }
      ];

    case 'AGENT':
      return [
        { feature: 'projects', ...viewOnly },
        { feature: 'units', view: true, create: false, edit: true, del: false },
        { feature: 'pipelines', view: true, create: true, edit: true, del: false },
        { feature: 'clients', view: true, create: true, edit: true, del: false },
        { feature: 'activities', ...fullAccess },
        { feature: 'commissions', ...viewOnly },
        { feature: 'publicProjectPage', ...viewOnly },
        { feature: 'media', ...viewOnly }
      ];

    case 'CUSTOMER':
      return [
        { feature: 'projects', ...viewOnly },
        { feature: 'units', ...viewOnly },
        { feature: 'publicProjectPage', ...viewOnly },
        { feature: 'media', ...viewOnly }
      ];

    case 'CONSTRUCTION_SUPERVISOR':
      return [
        { feature: 'sitesOverview', ...viewOnly },
        { feature: 'workPlanning', ...fullAccess },
        { feature: 'projectEconomics', ...viewOnly },
        { feature: 'documentsCompliance', ...fullAccess },
        { feature: 'siteSupervision', ...fullAccess },
        { feature: 'variants', ...fullAccess },
        { feature: 'criticalEvents', ...fullAccess },
        { feature: 'operationsKPIs', ...viewOnly }
      ];

    case 'FINANCE_CFO':
      return [
        { feature: 'movementsHub', ...fullAccess },
        { feature: 'fixedCosts', ...fullAccess },
        { feature: 'loansFinancing', ...fullAccess },
        { feature: 'treasuryCashflow', ...fullAccess },
        { feature: 'managementControl', ...viewOnly },
        { feature: 'portfolioKPIs', ...viewOnly },
        { feature: 'operationsKPIs', ...viewOnly },
        { feature: 'commercialKPIs', ...viewOnly },
        { feature: 'hrResources', ...viewOnly },
        { feature: 'hrAssignments', ...viewOnly },
        { feature: 'hrProductivityDashboard', ...viewOnly }
      ];

    case 'MARKETING_MANAGER':
      return [
        { feature: 'socialCalendar', ...fullAccess },
        { feature: 'emailCampaigns', ...fullAccess },
        { feature: 'funnels', ...fullAccess },
        { feature: 'websitesLanding', ...fullAccess },
        { feature: 'aiAgents', ...fullAccess },
        { feature: 'automations', ...fullAccess },
        { feature: 'marketingAnalytics', ...viewOnly },
        { feature: 'commercialKPIs', ...viewOnly }
      ];

    default:
      return [];
  }
}

// Named exports
export { listUsers, getUser, upsertUser, disableUser, sendInvite, getDefaultModuleAccess, getRoleDefaults };

// Default export for convenience
export const usersService = {
  listUsers,
  getUser,
  upsertUser,
  disableUser,
  sendInvite,
  getDefaultModuleAccess,
  getRoleDefaults
};
