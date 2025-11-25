export type CommissionBasis = 'GROSS' | 'NET';
export type CommissionStatus = 'PENDING' | 'APPROVED' | 'PAID' | 'REVERSED';
export type LeadSource = 'Website' | 'Referral' | 'OpenHouse' | 'Ads' | 'Social' | 'Other';
export type DealStage = 'NEW' | 'QUALIFIED' | 'PROPOSAL' | 'NEGOTIATION' | 'CLOSED_WON' | 'CLOSED_LOST';

export type AgentSplit = {
  agentId: string;
  agentName: string;
  splitPct: number;
};

export type Deal = {
  id: string;
  projectId?: string;
  projectName?: string;
  unitId?: string;
  unitCode?: string;
  agentSplits?: AgentSplit[];
  closeDate?: string;
  stage: DealStage;
  amount: number;
  discounts?: number;
  capitolatoValue?: number;
  leadSource?: LeadSource;
};

export type CommissionTier = {
  min: number;
  max?: number;
  ratePct: number;
};

export type CommissionSettings = {
  baseRatePct: number;
  basis: CommissionBasis;
  includeCapitolato: boolean;
  includeVAT: boolean;
  clawbackDays: number;
  tiers?: CommissionTier[];
};

export type CommissionRecord = {
  id: string;
  dealId: string;
  dealAmount: number;
  agentId: string;
  agentName: string;
  projectId?: string;
  projectName?: string;
  unitId?: string;
  unitCode?: string;
  ratePct: number;
  basis: CommissionBasis;
  commissionDue: number;
  status: CommissionStatus;
  createdAt: string;
  payoutDate?: string;
  reversalReason?: string;
  leadSource?: LeadSource;
  closeDate?: string;
};

export type CommissionSummary = {
  totalSales: number;
  commissionDue: number;
  commissionPaid: number;
  commissionOutstanding: number;
  forecast30d: number;
  forecast90d: number;
};

export type AgentCommissionSummary = {
  agentId: string;
  agentName: string;
  dealsCount: number;
  totalSales: number;
  commissionDue: number;
  commissionPaid: number;
  commissionOutstanding: number;
  conversionRate: number;
  avgDealSize: number;
  topLeadSources: Array<{ source: LeadSource; count: number }>;
};

export type ProjectCommissionSummary = {
  projectId: string;
  projectName: string;
  unitsSold: number;
  totalSales: number;
  commissionDue: number;
  commissionPaid: number;
  commissionOutstanding: number;
  topAgents: Array<{ agentId: string; agentName: string; commission: number }>;
  topSources: Array<{ source: LeadSource; count: number }>;
};

export const STAGE_PROBABILITY: Record<DealStage, number> = {
  NEW: 0.1,
  QUALIFIED: 0.3,
  PROPOSAL: 0.5,
  NEGOTIATION: 0.7,
  CLOSED_WON: 1.0,
  CLOSED_LOST: 0.0,
};
