// Mocked API service for dashboard data

export interface KPIData {
    id: string;
    title: string;
    value: string | number;
    change: string;
    trend: 'up' | 'down';
    icon: string;
  }
  
  export interface RevenueData {
    month: string;
    revenue: number;
    target: number;
  }
  
  export interface ConversionData {
    stage: string;
    value: number;
    color: string;
  }
  
  export interface Activity {
    id: string;
    client: string;
    action: string;
    project: string;
    timestamp: string;
    type: 'meeting' | 'call' | 'email' | 'contract';
  }
  
  export interface DashboardData {
    kpis: KPIData[];
    revenueData: RevenueData[];
    conversionData: ConversionData[];
    activities: Activity[];
  }
  
  // Simulate API delay
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  // Mock data
  const mockDashboardData: DashboardData = {
    kpis: [
      {
        id: 'total-projects',
        title: 'Total Projects',
        value: 24,
        change: '+12%',
        trend: 'up',
        icon: 'Building2',
      },
      {
        id: 'active-pipelines',
        title: 'Active Pipelines',
        value: 8,
        change: '+5%',
        trend: 'up',
        icon: 'GitBranch',
      },
      {
        id: 'active-clients',
        title: 'Active Clients',
        value: 156,
        change: '+8%',
        trend: 'up',
        icon: 'Users',
      },
      {
        id: 'conversion-rate',
        title: 'Conversion Rate',
        value: '68%',
        change: '-2.3%',
        trend: 'down',
        icon: 'TrendingUp',
      },
      {
        id: 'total-revenue',
        title: 'Total Revenue',
        value: '$8.4M',
        change: '+23%',
        trend: 'up',
        icon: 'DollarSign',
      },
      {
        id: 'avg-deal-size',
        title: 'Avg Deal Size',
        value: '$425K',
        change: '+15%',
        trend: 'up',
        icon: 'Receipt',
      },
    ],
    revenueData: [
      { month: 'Jan', revenue: 680000, target: 650000 },
      { month: 'Feb', revenue: 720000, target: 700000 },
      { month: 'Mar', revenue: 890000, target: 750000 },
      { month: 'Apr', revenue: 950000, target: 800000 },
      { month: 'May', revenue: 1100000, target: 900000 },
      { month: 'Jun', revenue: 1280000, target: 1000000 },
      { month: 'Jul', revenue: 1150000, target: 1050000 },
      { month: 'Aug', revenue: 1320000, target: 1100000 },
    ],
    conversionData: [
      { stage: 'New Leads', value: 35, color: '#1E2D3D' },
      { stage: 'Qualified', value: 25, color: '#2A3F54' },
      { stage: 'Proposal', value: 18, color: '#C4A484' },
      { stage: 'Negotiation', value: 12, color: '#D4B89C' },
      { stage: 'Closed Won', value: 10, color: '#8B7355' },
    ],
    activities: [
      {
        id: '1',
        client: 'Sarah Johnson',
        action: 'viewed property',
        project: 'Sunset Heights',
        timestamp: '2 hours ago',
        type: 'meeting',
      },
      {
        id: '2',
        client: 'Michael Chen',
        action: 'signed contract',
        project: 'Villa Royale',
        timestamp: '4 hours ago',
        type: 'contract',
      },
      {
        id: '3',
        client: 'Emily Rodriguez',
        action: 'scheduled viewing',
        project: 'Ocean View Apartments',
        timestamp: '5 hours ago',
        type: 'call',
      },
      {
        id: '4',
        client: 'David Kim',
        action: 'requested information',
        project: 'Downtown Lofts',
        timestamp: '1 day ago',
        type: 'email',
      },
      {
        id: '5',
        client: 'Lisa Wang',
        action: 'attended site visit',
        project: 'Sunset Heights',
        timestamp: '1 day ago',
        type: 'meeting',
      },
      {
        id: '6',
        client: 'James Brown',
        action: 'phone consultation',
        project: 'Villa Royale',
        timestamp: '2 days ago',
        type: 'call',
      },
    ],
  };
  
  // Mocked API functions
  export const dashboardService = {
    /**
     * Fetch all dashboard data
     */
    async getDashboardData(): Promise<DashboardData> {
      await delay(500); // Simulate network delay
      return mockDashboardData;
    },
  
    /**
     * Fetch only KPI data
     */
    async getKPIs(): Promise<KPIData[]> {
      await delay(300);
      return mockDashboardData.kpis;
    },
  
    /**
     * Fetch only revenue data
     */
    async getRevenueData(): Promise<RevenueData[]> {
      await delay(300);
      return mockDashboardData.revenueData;
    },
  
    /**
     * Fetch only conversion data
     */
    async getConversionData(): Promise<ConversionData[]> {
      await delay(300);
      return mockDashboardData.conversionData;
    },
  
    /**
     * Fetch only activities
     */
    async getActivities(): Promise<Activity[]> {
      await delay(300);
      return mockDashboardData.activities;
    },
  };
  