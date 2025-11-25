import {
    CommissionSettings,
    CommissionRecord,
    CommissionSummary,
    AgentCommissionSummary,
    ProjectCommissionSummary,
    Deal,
    STAGE_PROBABILITY,
    CommissionStatus,
    LeadSource,
  } from '@/types/commission';
  
  // Mock settings
  const mockSettings: CommissionSettings = {
    baseRatePct: 2.5,
    basis: 'NET',
    includeCapitolato: true,
    includeVAT: false,
    clawbackDays: 90,
    tiers: [
      { min: 0, max: 100000, ratePct: 2.0 },
      { min: 100000, max: 250000, ratePct: 2.5 },
      { min: 250000, ratePct: 3.0 },
    ],
  };
  
  // Mock deals (6 months of data)
  const mockDeals: Deal[] = [
    // Recent closed won
    {
      id: 'd1',
      projectId: 'p1',
      projectName: 'Luxury Residence',
      unitId: 'u1',
      unitCode: 'A-101',
      agentSplits: [{ agentId: 'agent1', agentName: 'Sarah Mitchell', splitPct: 100 }],
      closeDate: '2025-01-15',
      stage: 'CLOSED_WON',
      amount: 350000,
      discounts: 5000,
      capitolatoValue: 15000,
      leadSource: 'Website',
    },
    {
      id: 'd2',
      projectId: 'p1',
      projectName: 'Luxury Residence',
      unitId: 'u2',
      unitCode: 'A-102',
      agentSplits: [
        { agentId: 'agent2', agentName: 'Mike Chen', splitPct: 70 },
        { agentId: 'agent3', agentName: 'Emma Davis', splitPct: 30 },
      ],
      closeDate: '2025-01-20',
      stage: 'CLOSED_WON',
      amount: 425000,
      discounts: 0,
      capitolatoValue: 20000,
      leadSource: 'Referral',
    },
    {
      id: 'd3',
      projectId: 'p2',
      projectName: 'Downtown Tower',
      unitId: 'u3',
      unitCode: 'B-301',
      agentSplits: [{ agentId: 'agent1', agentName: 'Sarah Mitchell', splitPct: 100 }],
      closeDate: '2024-12-28',
      stage: 'CLOSED_WON',
      amount: 280000,
      discounts: 8000,
      capitolatoValue: 12000,
      leadSource: 'OpenHouse',
    },
    {
      id: 'd4',
      projectId: 'p2',
      projectName: 'Downtown Tower',
      unitId: 'u4',
      unitCode: 'B-302',
      agentSplits: [{ agentId: 'agent4', agentName: 'James Wilson', splitPct: 100 }],
      closeDate: '2024-12-15',
      stage: 'CLOSED_WON',
      amount: 310000,
      discounts: 10000,
      capitolatoValue: 0,
      leadSource: 'Ads',
    },
    {
      id: 'd5',
      projectId: 'p3',
      projectName: 'Green Valley',
      unitId: 'u5',
      unitCode: 'C-201',
      agentSplits: [{ agentId: 'agent5', agentName: 'Lisa Brown', splitPct: 100 }],
      closeDate: '2024-11-30',
      stage: 'CLOSED_WON',
      amount: 195000,
      discounts: 5000,
      capitolatoValue: 8000,
      leadSource: 'Social',
    },
    {
      id: 'd6',
      projectId: 'p1',
      projectName: 'Luxury Residence',
      unitId: 'u6',
      unitCode: 'A-103',
      agentSplits: [{ agentId: 'agent2', agentName: 'Mike Chen', splitPct: 100 }],
      closeDate: '2024-11-15',
      stage: 'CLOSED_WON',
      amount: 390000,
      discounts: 0,
      capitolatoValue: 18000,
      leadSource: 'Website',
    },
    // Older closed won
    {
      id: 'd7',
      projectId: 'p2',
      projectName: 'Downtown Tower',
      unitId: 'u7',
      unitCode: 'B-303',
      agentSplits: [{ agentId: 'agent3', agentName: 'Emma Davis', splitPct: 100 }],
      closeDate: '2024-10-20',
      stage: 'CLOSED_WON',
      amount: 295000,
      discounts: 5000,
      capitolatoValue: 11000,
      leadSource: 'Referral',
    },
    {
      id: 'd8',
      projectId: 'p3',
      projectName: 'Green Valley',
      unitId: 'u8',
      unitCode: 'C-202',
      agentSplits: [{ agentId: 'agent1', agentName: 'Sarah Mitchell', splitPct: 100 }],
      closeDate: '2024-09-25',
      stage: 'CLOSED_WON',
      amount: 210000,
      discounts: 0,
      capitolatoValue: 9000,
      leadSource: 'OpenHouse',
    },
    {
      id: 'd9',
      projectId: 'p1',
      projectName: 'Luxury Residence',
      unitId: 'u9',
      unitCode: 'A-104',
      agentSplits: [{ agentId: 'agent4', agentName: 'James Wilson', splitPct: 100 }],
      closeDate: '2024-08-30',
      stage: 'CLOSED_WON',
      amount: 410000,
      discounts: 10000,
      capitolatoValue: 22000,
      leadSource: 'Website',
    },
    {
      id: 'd10',
      projectId: 'p2',
      projectName: 'Downtown Tower',
      unitId: 'u10',
      unitCode: 'B-304',
      agentSplits: [
        { agentId: 'agent5', agentName: 'Lisa Brown', splitPct: 60 },
        { agentId: 'agent2', agentName: 'Mike Chen', splitPct: 40 },
      ],
      closeDate: '2024-08-15',
      stage: 'CLOSED_WON',
      amount: 305000,
      discounts: 0,
      capitolatoValue: 14000,
      leadSource: 'Ads',
    },
    // Pipeline (open deals)
    {
      id: 'd11',
      projectId: 'p1',
      projectName: 'Luxury Residence',
      unitId: 'u11',
      unitCode: 'A-105',
      agentSplits: [{ agentId: 'agent1', agentName: 'Sarah Mitchell', splitPct: 100 }],
      stage: 'NEGOTIATION',
      amount: 380000,
      discounts: 0,
      capitolatoValue: 17000,
      leadSource: 'Referral',
    },
    {
      id: 'd12',
      projectId: 'p3',
      projectName: 'Green Valley',
      unitId: 'u12',
      unitCode: 'C-203',
      agentSplits: [{ agentId: 'agent3', agentName: 'Emma Davis', splitPct: 100 }],
      stage: 'PROPOSAL',
      amount: 215000,
      discounts: 5000,
      capitolatoValue: 10000,
      leadSource: 'Social',
    },
    {
      id: 'd13',
      projectId: 'p2',
      projectName: 'Downtown Tower',
      unitId: 'u13',
      unitCode: 'B-305',
      agentSplits: [{ agentId: 'agent4', agentName: 'James Wilson', splitPct: 100 }],
      stage: 'QUALIFIED',
      amount: 290000,
      discounts: 0,
      capitolatoValue: 13000,
      leadSource: 'Website',
    },
  ];
  
  // Generate commission records from deals
  const mockCommissionRecords: CommissionRecord[] = mockDeals
    .filter((d) => d.stage === 'CLOSED_WON')
    .flatMap((deal) => {
      const basisAmount =
        mockSettings.basis === 'NET'
          ? deal.amount - (deal.discounts || 0) + (mockSettings.includeCapitolato ? deal.capitolatoValue || 0 : 0)
          : deal.amount;
  
      // Find tier rate
      const tier = mockSettings.tiers?.find((t) => basisAmount >= t.min && (!t.max || basisAmount < t.max));
      const ratePct = tier?.ratePct || mockSettings.baseRatePct;
  
      return (deal.agentSplits || []).map((split, idx) => {
        const commissionDue = (basisAmount * ratePct * split.splitPct) / 10000;
        const daysAgo = Math.floor(
          (new Date().getTime() - new Date(deal.closeDate || '').getTime()) / (1000 * 60 * 60 * 24)
        );
  
        let status: CommissionStatus;
        if (daysAgo > 60) status = 'PAID';
        else if (daysAgo > 30) status = 'APPROVED';
        else status = 'PENDING';
  
        return {
          id: `comm-${deal.id}-${idx}`,
          dealId: deal.id,
          dealAmount: deal.amount,
          agentId: split.agentId,
          agentName: split.agentName,
          projectId: deal.projectId,
          projectName: deal.projectName,
          unitId: deal.unitId,
          unitCode: deal.unitCode,
          ratePct,
          basis: mockSettings.basis,
          commissionDue,
          status,
          createdAt: deal.closeDate || new Date().toISOString(),
          payoutDate: status === 'PAID' ? new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString() : undefined,
          leadSource: deal.leadSource,
          closeDate: deal.closeDate,
        };
      });
    });
  
  export async function getCommissionSettings(): Promise<CommissionSettings> {
    return mockSettings;
  }
  
  export async function listCommissionRecords(filters?: {
    agentId?: string;
    projectId?: string;
    status?: CommissionStatus[];
    dateFrom?: string;
    dateTo?: string;
    leadSource?: LeadSource[];
  }): Promise<CommissionRecord[]> {
    await new Promise((resolve) => setTimeout(resolve, 100));
  
    let filtered = [...mockCommissionRecords];
  
    if (filters?.agentId) {
      filtered = filtered.filter((r) => r.agentId === filters.agentId);
    }
    if (filters?.projectId) {
      filtered = filtered.filter((r) => r.projectId === filters.projectId);
    }
    if (filters?.status?.length) {
      filtered = filtered.filter((r) => filters.status!.includes(r.status));
    }
    if (filters?.dateFrom) {
      filtered = filtered.filter((r) => r.closeDate && r.closeDate >= filters.dateFrom!);
    }
    if (filters?.dateTo) {
      filtered = filtered.filter((r) => r.closeDate && r.closeDate <= filters.dateTo!);
    }
    if (filters?.leadSource?.length) {
      filtered = filtered.filter((r) => r.leadSource && filters.leadSource!.includes(r.leadSource));
    }
  
    return filtered;
  }
  
  export async function getCommissionSummary(filters?: {
    agentId?: string;
    projectId?: string;
    dateFrom?: string;
    dateTo?: string;
  }): Promise<CommissionSummary> {
    const records = await listCommissionRecords(filters);
  
    const totalSales = records.reduce((sum, r) => sum + r.dealAmount, 0);
    const commissionDue = records.reduce((sum, r) => sum + r.commissionDue, 0);
    const commissionPaid = records.filter((r) => r.status === 'PAID').reduce((sum, r) => sum + r.commissionDue, 0);
    const commissionOutstanding = records
      .filter((r) => r.status === 'PENDING' || r.status === 'APPROVED')
      .reduce((sum, r) => sum + r.commissionDue, 0);
  
    // Forecast from pipeline
    const pipelineDeals = mockDeals.filter(
      (d) => d.stage !== 'CLOSED_WON' && d.stage !== 'CLOSED_LOST' && (!filters?.agentId || d.agentSplits?.some((s) => s.agentId === filters.agentId))
    );
  
    const forecast30d = pipelineDeals
      .filter((d) => ['NEGOTIATION', 'PROPOSAL'].includes(d.stage))
      .reduce((sum, d) => {
        const basisAmount =
          mockSettings.basis === 'NET'
            ? d.amount - (d.discounts || 0) + (mockSettings.includeCapitolato ? d.capitolatoValue || 0 : 0)
            : d.amount;
        const tier = mockSettings.tiers?.find((t) => basisAmount >= t.min && (!t.max || basisAmount < t.max));
        const ratePct = tier?.ratePct || mockSettings.baseRatePct;
        const estComm = (basisAmount * ratePct) / 100;
        return sum + estComm * STAGE_PROBABILITY[d.stage];
      }, 0);
  
    const forecast90d = pipelineDeals.reduce((sum, d) => {
      const basisAmount =
        mockSettings.basis === 'NET'
          ? d.amount - (d.discounts || 0) + (mockSettings.includeCapitolato ? d.capitolatoValue || 0 : 0)
          : d.amount;
      const tier = mockSettings.tiers?.find((t) => basisAmount >= t.min && (!t.max || basisAmount < t.max));
      const ratePct = tier?.ratePct || mockSettings.baseRatePct;
      const estComm = (basisAmount * ratePct) / 100;
      return sum + estComm * STAGE_PROBABILITY[d.stage];
    }, 0);
  
    return {
      totalSales,
      commissionDue,
      commissionPaid,
      commissionOutstanding,
      forecast30d,
      forecast90d,
    };
  }
  
  export async function getAgentCommissionSummaries(filters?: {
    dateFrom?: string;
    dateTo?: string;
  }): Promise<AgentCommissionSummary[]> {
    const records = await listCommissionRecords(filters);
  
    const agentMap = new Map<string, AgentCommissionSummary>();
  
    records.forEach((rec) => {
      if (!agentMap.has(rec.agentId)) {
        agentMap.set(rec.agentId, {
          agentId: rec.agentId,
          agentName: rec.agentName,
          dealsCount: 0,
          totalSales: 0,
          commissionDue: 0,
          commissionPaid: 0,
          commissionOutstanding: 0,
          conversionRate: 0,
          avgDealSize: 0,
          topLeadSources: [],
        });
      }
  
      const summary = agentMap.get(rec.agentId)!;
      summary.dealsCount++;
      summary.totalSales += rec.dealAmount;
      summary.commissionDue += rec.commissionDue;
      if (rec.status === 'PAID') summary.commissionPaid += rec.commissionDue;
      if (rec.status === 'PENDING' || rec.status === 'APPROVED') summary.commissionOutstanding += rec.commissionDue;
    });
  
    // Calculate avg, conversion rate, top sources
    agentMap.forEach((summary) => {
      summary.avgDealSize = summary.totalSales / summary.dealsCount;
      summary.conversionRate = 0.65; // Mock conversion rate
  
      const sourceCount = new Map<LeadSource, number>();
      records
        .filter((r) => r.agentId === summary.agentId && r.leadSource)
        .forEach((r) => {
          sourceCount.set(r.leadSource!, (sourceCount.get(r.leadSource!) || 0) + 1);
        });
  
      summary.topLeadSources = Array.from(sourceCount.entries())
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
    });
  
    return Array.from(agentMap.values()).sort((a, b) => b.commissionDue - a.commissionDue);
  }
  
  export async function getProjectCommissionSummaries(filters?: {
    dateFrom?: string;
    dateTo?: string;
  }): Promise<ProjectCommissionSummary[]> {
    const records = await listCommissionRecords(filters);
  
    const projectMap = new Map<string, ProjectCommissionSummary>();
  
    records.forEach((rec) => {
      if (!rec.projectId) return;
  
      if (!projectMap.has(rec.projectId)) {
        projectMap.set(rec.projectId, {
          projectId: rec.projectId,
          projectName: rec.projectName || rec.projectId,
          unitsSold: 0,
          totalSales: 0,
          commissionDue: 0,
          commissionPaid: 0,
          commissionOutstanding: 0,
          topAgents: [],
          topSources: [],
        });
      }
  
      const summary = projectMap.get(rec.projectId)!;
      summary.unitsSold++;
      summary.totalSales += rec.dealAmount;
      summary.commissionDue += rec.commissionDue;
      if (rec.status === 'PAID') summary.commissionPaid += rec.commissionDue;
      if (rec.status === 'PENDING' || rec.status === 'APPROVED') summary.commissionOutstanding += rec.commissionDue;
    });
  
    // Calculate top agents and sources
    projectMap.forEach((summary) => {
      const agentComm = new Map<string, { agentId: string; agentName: string; commission: number }>();
      const sourceCount = new Map<LeadSource, number>();
  
      records
        .filter((r) => r.projectId === summary.projectId)
        .forEach((r) => {
          if (!agentComm.has(r.agentId)) {
            agentComm.set(r.agentId, { agentId: r.agentId, agentName: r.agentName, commission: 0 });
          }
          agentComm.get(r.agentId)!.commission += r.commissionDue;
  
          if (r.leadSource) {
            sourceCount.set(r.leadSource, (sourceCount.get(r.leadSource) || 0) + 1);
          }
        });
  
      summary.topAgents = Array.from(agentComm.values())
        .sort((a, b) => b.commission - a.commission)
        .slice(0, 3);
  
      summary.topSources = Array.from(sourceCount.entries())
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
    });
  
    return Array.from(projectMap.values()).sort((a, b) => b.commissionDue - a.commissionDue);
  }
  
  export async function approvePayout(ids: string[]): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    mockCommissionRecords.forEach((rec) => {
      if (ids.includes(rec.id) && rec.status === 'PENDING') {
        rec.status = 'APPROVED';
      }
    });
  }
  
  export async function markPaid(ids: string[], date: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    mockCommissionRecords.forEach((rec) => {
      if (ids.includes(rec.id) && (rec.status === 'PENDING' || rec.status === 'APPROVED')) {
        rec.status = 'PAID';
        rec.payoutDate = date;
      }
    });
  }
  
  export async function reverseCommission(id: string, reason: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const rec = mockCommissionRecords.find((r) => r.id === id);
    if (rec) {
      rec.status = 'REVERSED';
      rec.reversalReason = reason;
    }
  }
  
  export function estimateCommissionFromDeal(deal: Deal, settings: CommissionSettings): number {
    const basisAmount =
      settings.basis === 'NET'
        ? deal.amount - (deal.discounts || 0) + (settings.includeCapitolato ? deal.capitolatoValue || 0 : 0)
        : deal.amount;
  
    const tier = settings.tiers?.find((t) => basisAmount >= t.min && (!t.max || basisAmount < t.max));
    const ratePct = tier?.ratePct || settings.baseRatePct;
  
    const estComm = (basisAmount * ratePct) / 100;
    return estComm * STAGE_PROBABILITY[deal.stage];
  }
  