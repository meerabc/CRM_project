import { User, FeatureKey } from '@/types/users';

export function can(
  user: User | null,
  feature: FeatureKey,
  action: 'view' | 'create' | 'edit' | 'del' = 'view'
): boolean {
  if (!user) return false;
  
  const permission = user.permissions.find(p => p.feature === feature);
  if (!permission) return false;
  
  return permission[action] === true;
}

export function isWithinScope(
  user: User | null,
  item: { projectId?: string; unitId?: string }
): boolean {
  if (!user) return false;
  
  // Developer always has full access
  if (user.role === 'DEVELOPER') return true;
  
  // For agents and customers, check assignments
  if (item.projectId && user.assignedProjectIds?.length) {
    if (!user.assignedProjectIds.includes(item.projectId)) {
      return false;
    }
  }
  
  if (item.unitId && user.assignedUnitIds?.length) {
    if (!user.assignedUnitIds.includes(item.unitId)) {
      return false;
    }
  }
  
  return true;
}

export function getCurrentUser(): User | null {
  // Mock: return the developer user for now
  // In real app, this would fetch from auth context
  return {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@tecma.dev',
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
    status: 'ACTIVE'
  };
}
