export type DateRangePreset = "today" | "week" | "month" | "quarter" | "year" | "custom";
export type ConstructionStatus = "planned" | "in_progress" | "completed" | "sold_out" | "archived";
export type LeadSource = "web" | "referral" | "walk_in" | "social" | "campaign" | "other";

export interface AnalyticsFilters {
  dateRange: {
    preset: DateRangePreset;
    from?: string;
    to?: string;
  };
  projectIds?: string[];
  constructionStatus?: ConstructionStatus[];
  leadSources?: LeadSource[];
  opportunityStages?: string[];
}

export interface MetaAdsData {
  spend: number;
  impressions: number;
  clicks: number;
  cpc: number;
  ctr: number;
  conversions: number;
  cpa: number;
  roas: number;
  campaignBreakdown: {
    campaign: string;
    spend: number;
    clicks: number;
    conversions: number;
    cpa: number;
    roas: number;
  }[];
}

export interface GA4Data {
  sessions: number;
  users: number;
  newUsers: number;
  bounceRate: number;
  avgSessionDuration: number;
  pageviews: number;
  conversions: number;
  topLandingPages: {
    path: string;
    sessions: number;
    conversionRate: number;
  }[];
}

export interface UTMData {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
  term?: string;
  leads: number;
  conversions: number;
  conversionRate: number;
  value: number;
  landingPage: string;
  referrerDomain?: string;
  avgSessionDuration: number;
  pagesPerSession: number;
  conversionPage?: string;
}

export interface AnalyticsSummary {
  totalRevenue: number;
  totalUnits: number;
  activeClients: number;
  opportunitiesInProgress: number;
  conversionRate: number;
  projectsCompleted: number;
  avgLeadResponseTime: number;
  opportunitiesByStage: Record<string, { count: number; value: number }>;
  leadSourceBreakdown: Record<string, { count: number; conversion: number; value: number }>;
  projectPerformance: {
    projectId: string;
    projectName: string;
    conversionRate: number;
    totalValue: number;
    unitsSold: number;
    unitsTotal: number;
    avgDaysToClose: number;
  }[];
  agentPerformance: {
    agentId: string;
    agentName: string;
    deals: number;
    conversion: number;
    totalValue: number;
    avgTimeToClose: number;
    activityCount: number;
  }[];
  activityTrends: {
    date: string;
    calls: number;
    emails: number;
    visits: number;
    tasks: number;
  }[];
  pipelineFunnel: {
    stage: string;
    count: number;
    value: number;
    avgDaysInStage: number;
  }[];
  weeklyTrends: {
    week: string;
    created: number;
    won: number;
    lost: number;
  }[];
  activityHeatmap: {
    day: number;
    hour: number;
    count: number;
  }[];
  stageByProject?: {
    stage: string;
    projectBreakdown: { projectName: string; count: number; value: number }[];
  }[];
  // Marketing data
  metaAds?: MetaAdsData;
  ga4?: GA4Data;
  utmData?: UTMData[];
  channelMix?: {
    channel: string;
    spend: number;
    conversions: number;
    value: number;
  }[];
}
