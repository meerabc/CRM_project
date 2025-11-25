import { AnalyticsFilters, AnalyticsSummary, MetaAdsData, GA4Data, UTMData } from "../types/analytics";

// Generate fake Meta Ads data
const generateMetaAdsData = (multiplier: number): MetaAdsData => ({
  spend: Math.round(12500 * multiplier),
  impressions: Math.round(245000 * multiplier),
  clicks: Math.round(8420 * multiplier),
  cpc: 1.48,
  ctr: 3.44,
  conversions: Math.round(156 * multiplier),
  cpa: 80.13,
  roas: 6.72,
  campaignBreakdown: [
    { campaign: "Spring Launch 2025", spend: Math.round(4200 * multiplier), clicks: Math.round(2840 * multiplier), conversions: Math.round(52 * multiplier), cpa: 80.77, roas: 7.2 },
    { campaign: "Sunset Heights Promo", spend: Math.round(3800 * multiplier), clicks: Math.round(2520 * multiplier), conversions: Math.round(48 * multiplier), cpa: 79.17, roas: 6.8 },
    { campaign: "Marina Bay Launch", spend: Math.round(2500 * multiplier), clicks: Math.round(1680 * multiplier), conversions: Math.round(32 * multiplier), cpa: 78.13, roas: 6.5 },
    { campaign: "Green Valley Estate", spend: Math.round(2000 * multiplier), clicks: Math.round(1380 * multiplier), conversions: Math.round(24 * multiplier), cpa: 83.33, roas: 6.2 },
  ],
});

// Generate fake GA4 data
const generateGA4Data = (multiplier: number): GA4Data => ({
  sessions: Math.round(42580 * multiplier),
  users: Math.round(31240 * multiplier),
  newUsers: Math.round(24680 * multiplier),
  bounceRate: 32.4,
  avgSessionDuration: 4.32,
  pageviews: Math.round(128420 * multiplier),
  conversions: Math.round(168 * multiplier),
  topLandingPages: [
    { path: "/projects/sunset-heights", sessions: Math.round(8420 * multiplier), conversionRate: 4.2 },
    { path: "/projects/marina-bay", sessions: Math.round(7240 * multiplier), conversionRate: 3.8 },
    { path: "/", sessions: Math.round(6840 * multiplier), conversionRate: 2.9 },
    { path: "/projects/green-valley", sessions: Math.round(5680 * multiplier), conversionRate: 3.6 },
    { path: "/contact", sessions: Math.round(4280 * multiplier), conversionRate: 8.4 },
  ],
});

// Generate fake UTM data
const generateUTMData = (multiplier: number): UTMData[] => [
  {
    source: "facebook",
    medium: "cpc",
    campaign: "spring2025",
    content: "carousel-ad",
    term: "luxury apartments",
    leads: Math.round(68 * multiplier),
    conversions: Math.round(42 * multiplier),
    conversionRate: 61.8,
    value: Math.round(1680000 * multiplier),
    landingPage: "/projects/sunset-heights",
    referrerDomain: "facebook.com",
    avgSessionDuration: 5.2,
    pagesPerSession: 4.8,
    conversionPage: "/contact",
  },
  {
    source: "google",
    medium: "cpc",
    campaign: "branded-search",
    term: "marina bay residences",
    leads: Math.round(52 * multiplier),
    conversions: Math.round(38 * multiplier),
    conversionRate: 73.1,
    value: Math.round(1520000 * multiplier),
    landingPage: "/projects/marina-bay",
    referrerDomain: "google.com",
    avgSessionDuration: 6.1,
    pagesPerSession: 5.4,
    conversionPage: "/contact",
  },
  {
    source: "instagram",
    medium: "social",
    campaign: "lifestyle-content",
    content: "reel-video",
    leads: Math.round(38 * multiplier),
    conversions: Math.round(22 * multiplier),
    conversionRate: 57.9,
    value: Math.round(880000 * multiplier),
    landingPage: "/projects/green-valley",
    referrerDomain: "instagram.com",
    avgSessionDuration: 3.8,
    pagesPerSession: 3.2,
    conversionPage: "/projects/green-valley",
  },
  {
    source: "email",
    medium: "newsletter",
    campaign: "monthly-update",
    leads: Math.round(28 * multiplier),
    conversions: Math.round(24 * multiplier),
    conversionRate: 85.7,
    value: Math.round(960000 * multiplier),
    landingPage: "/",
    avgSessionDuration: 7.4,
    pagesPerSession: 6.8,
    conversionPage: "/contact",
  },
  {
    source: "linkedin",
    medium: "social",
    campaign: "b2b-investors",
    content: "article-post",
    leads: Math.round(18 * multiplier),
    conversions: Math.round(14 * multiplier),
    conversionRate: 77.8,
    value: Math.round(560000 * multiplier),
    landingPage: "/projects",
    referrerDomain: "linkedin.com",
    avgSessionDuration: 8.2,
    pagesPerSession: 7.1,
    conversionPage: "/contact",
  },
  {
    source: "google",
    medium: "organic",
    campaign: "(organic)",
    leads: Math.round(45 * multiplier),
    conversions: Math.round(32 * multiplier),
    conversionRate: 71.1,
    value: Math.round(1280000 * multiplier),
    landingPage: "/projects/sunset-heights",
    referrerDomain: "google.com",
    avgSessionDuration: 5.8,
    pagesPerSession: 5.2,
    conversionPage: "/contact",
  },
];

// Mock data generator with realistic patterns
const generateAnalyticsSummary = (filters: AnalyticsFilters, projectId?: string, unitId?: string): AnalyticsSummary => {
  // Simulate date-based filtering effect
  const multiplier = filters.dateRange.preset === "today" ? 0.05 : 
                     filters.dateRange.preset === "week" ? 0.2 :
                     filters.dateRange.preset === "month" ? 0.8 : 1;
  
  // Scope multiplier for project/unit drill-downs
  const scopeMultiplier = unitId ? 0.15 : projectId ? 0.35 : 1;

  const finalMultiplier = multiplier * scopeMultiplier;

  return {
    totalRevenue: Math.round(8400000 * finalMultiplier),
    totalUnits: Math.round(342 * finalMultiplier),
    activeClients: Math.round(156 * finalMultiplier),
    opportunitiesInProgress: Math.round(48 * finalMultiplier),
    conversionRate: 68,
    projectsCompleted: Math.round(28 * finalMultiplier),
    avgLeadResponseTime: 2.4,
    
    opportunitiesByStage: {
      "New": { count: Math.round(45 * finalMultiplier), value: Math.round(1890000 * finalMultiplier) },
      "Contacted": { count: Math.round(38 * finalMultiplier), value: Math.round(1596000 * finalMultiplier) },
      "Visit Scheduled": { count: Math.round(28 * finalMultiplier), value: Math.round(1176000 * finalMultiplier) },
      "Offer Sent": { count: Math.round(18 * finalMultiplier), value: Math.round(756000 * finalMultiplier) },
      "Contract": { count: Math.round(12 * finalMultiplier), value: Math.round(504000 * finalMultiplier) },
      "Won": { count: Math.round(32 * finalMultiplier), value: Math.round(1344000 * finalMultiplier) },
      "Lost": { count: Math.round(15 * finalMultiplier), value: Math.round(630000 * finalMultiplier) },
    },

    leadSourceBreakdown: {
      "Web": { count: Math.round(68 * finalMultiplier), conversion: 72, value: Math.round(2856000 * finalMultiplier) },
      "Referral": { count: Math.round(42 * finalMultiplier), conversion: 81, value: Math.round(2016000 * finalMultiplier) },
      "Walk-in": { count: Math.round(28 * finalMultiplier), conversion: 64, value: Math.round(1176000 * finalMultiplier) },
      "Social": { count: Math.round(35 * finalMultiplier), conversion: 58, value: Math.round(1470000 * finalMultiplier) },
      "Campaign": { count: Math.round(22 * finalMultiplier), conversion: 69, value: Math.round(924000 * finalMultiplier) },
      "Other": { count: Math.round(12 * finalMultiplier), conversion: 52, value: Math.round(504000 * finalMultiplier) },
    },

    projectPerformance: [
      {
        projectId: "1",
        projectName: "Sunset Heights",
        conversionRate: 76,
        totalValue: Math.round(3200000 * finalMultiplier),
        unitsSold: Math.round(42 * finalMultiplier),
        unitsTotal: 52,
        avgDaysToClose: 45,
      },
      {
        projectId: "2",
        projectName: "Marina Bay Residences",
        conversionRate: 68,
        totalValue: Math.round(2800000 * finalMultiplier),
        unitsSold: Math.round(35 * finalMultiplier),
        unitsTotal: 48,
        avgDaysToClose: 52,
      },
      {
        projectId: "3",
        projectName: "Green Valley Estate",
        conversionRate: 72,
        totalValue: Math.round(2400000 * finalMultiplier),
        unitsSold: Math.round(28 * finalMultiplier),
        unitsTotal: 38,
        avgDaysToClose: 38,
      },
    ],

    agentPerformance: [
      {
        agentId: "1",
        agentName: "Sarah Mitchell",
        deals: Math.round(28 * finalMultiplier),
        conversion: 78,
        totalValue: Math.round(2100000 * finalMultiplier),
        avgTimeToClose: 42,
        activityCount: Math.round(185 * finalMultiplier),
      },
      {
        agentId: "2",
        agentName: "James Rodriguez",
        deals: Math.round(24 * finalMultiplier),
        conversion: 71,
        totalValue: Math.round(1800000 * finalMultiplier),
        avgTimeToClose: 48,
        activityCount: Math.round(162 * finalMultiplier),
      },
      {
        agentId: "3",
        agentName: "Emily Chen",
        deals: Math.round(22 * finalMultiplier),
        conversion: 75,
        totalValue: Math.round(1650000 * finalMultiplier),
        avgTimeToClose: 45,
        activityCount: Math.round(148 * finalMultiplier),
      },
      {
        agentId: "4",
        agentName: "Michael Torres",
        deals: Math.round(18 * finalMultiplier),
        conversion: 68,
        totalValue: Math.round(1350000 * finalMultiplier),
        avgTimeToClose: 51,
        activityCount: Math.round(128 * finalMultiplier),
      },
    ],

    activityTrends: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      calls: Math.round((12 + Math.random() * 8) * finalMultiplier),
      emails: Math.round((18 + Math.random() * 12) * finalMultiplier),
      visits: Math.round((5 + Math.random() * 5) * finalMultiplier),
      tasks: Math.round((8 + Math.random() * 6) * finalMultiplier),
    })),

    pipelineFunnel: [
      { stage: "New", count: Math.round(45 * finalMultiplier), value: Math.round(1890000 * finalMultiplier), avgDaysInStage: 3 },
      { stage: "Contacted", count: Math.round(38 * finalMultiplier), value: Math.round(1596000 * finalMultiplier), avgDaysInStage: 5 },
      { stage: "Visit Scheduled", count: Math.round(28 * finalMultiplier), value: Math.round(1176000 * finalMultiplier), avgDaysInStage: 8 },
      { stage: "Offer Sent", count: Math.round(18 * finalMultiplier), value: Math.round(756000 * finalMultiplier), avgDaysInStage: 12 },
      { stage: "Contract", count: Math.round(12 * finalMultiplier), value: Math.round(504000 * finalMultiplier), avgDaysInStage: 15 },
      { stage: "Won", count: Math.round(32 * finalMultiplier), value: Math.round(1344000 * finalMultiplier), avgDaysInStage: 0 },
    ],

    weeklyTrends: Array.from({ length: 12 }, (_, i) => ({
      week: `Week ${i + 1}`,
      created: Math.round((15 + Math.random() * 10) * finalMultiplier),
      won: Math.round((8 + Math.random() * 5) * finalMultiplier),
      lost: Math.round((3 + Math.random() * 3) * finalMultiplier),
    })),

    activityHeatmap: Array.from({ length: 7 }, (_, day) =>
      Array.from({ length: 24 }, (_, hour) => ({
        day,
        hour,
        count: hour >= 9 && hour <= 18 ? Math.round((5 + Math.random() * 10) * finalMultiplier) : Math.round(Math.random() * 3 * finalMultiplier),
      }))
    ).flat(),

    // Stage by project breakdown
    stageByProject: [
      {
        stage: "New",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(18 * finalMultiplier), value: Math.round(756000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(15 * finalMultiplier), value: Math.round(630000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(12 * finalMultiplier), value: Math.round(504000 * finalMultiplier) },
        ],
      },
      {
        stage: "Contacted",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(15 * finalMultiplier), value: Math.round(630000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(13 * finalMultiplier), value: Math.round(546000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(10 * finalMultiplier), value: Math.round(420000 * finalMultiplier) },
        ],
      },
      {
        stage: "Visit Scheduled",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(11 * finalMultiplier), value: Math.round(462000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(10 * finalMultiplier), value: Math.round(420000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(7 * finalMultiplier), value: Math.round(294000 * finalMultiplier) },
        ],
      },
      {
        stage: "Offer Sent",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(7 * finalMultiplier), value: Math.round(294000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(6 * finalMultiplier), value: Math.round(252000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(5 * finalMultiplier), value: Math.round(210000 * finalMultiplier) },
        ],
      },
      {
        stage: "Contract",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(5 * finalMultiplier), value: Math.round(210000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(4 * finalMultiplier), value: Math.round(168000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(3 * finalMultiplier), value: Math.round(126000 * finalMultiplier) },
        ],
      },
      {
        stage: "Won",
        projectBreakdown: [
          { projectName: "Sunset Heights", count: Math.round(13 * finalMultiplier), value: Math.round(546000 * finalMultiplier) },
          { projectName: "Marina Bay Residences", count: Math.round(11 * finalMultiplier), value: Math.round(462000 * finalMultiplier) },
          { projectName: "Green Valley Estate", count: Math.round(8 * finalMultiplier), value: Math.round(336000 * finalMultiplier) },
        ],
      },
    ],

    // Marketing data
    metaAds: generateMetaAdsData(finalMultiplier),
    ga4: generateGA4Data(finalMultiplier),
    utmData: generateUTMData(finalMultiplier),
    channelMix: [
      { channel: "Paid Social", spend: Math.round(6700 * finalMultiplier), conversions: Math.round(88 * finalMultiplier), value: Math.round(3520000 * finalMultiplier) },
      { channel: "Paid Search", spend: Math.round(4200 * finalMultiplier), conversions: Math.round(62 * finalMultiplier), value: Math.round(2480000 * finalMultiplier) },
      { channel: "Organic", spend: 0, conversions: Math.round(48 * finalMultiplier), value: Math.round(1920000 * finalMultiplier) },
      { channel: "Referral", spend: Math.round(800 * finalMultiplier), conversions: Math.round(32 * finalMultiplier), value: Math.round(1280000 * finalMultiplier) },
      { channel: "Direct", spend: 0, conversions: Math.round(18 * finalMultiplier), value: Math.round(720000 * finalMultiplier) },
    ],
  };
};

export const analyticsService = {
  async getAnalyticsSummary(filters: AnalyticsFilters, projectId?: string, unitId?: string): Promise<AnalyticsSummary> {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return generateAnalyticsSummary(filters, projectId, unitId);
  },

  // Save filters to localStorage
  saveFilters(filters: AnalyticsFilters) {
    localStorage.setItem("analytics-filters", JSON.stringify(filters));
  },

  // Load filters from localStorage
  loadFilters(): AnalyticsFilters | null {
    const saved = localStorage.getItem("analytics-filters");
    return saved ? JSON.parse(saved) : null;
  },
};
