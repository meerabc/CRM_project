import { Opportunity, OpportunityStage, ActivityLog } from "@/types/opportunity";

// Mock data for demo
const mockOpportunities: Opportunity[] = [
  {
    id: "opp-1",
    tenantId: "tenant-1",
    name: "Penthouse Suite Inquiry",
    amount: 450000,
    status: "Open",
    stage: "New Leads",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Sarah Johnson",
    contactEmail: "sarah.johnson@email.com",
    contactPhone: "+1 555-0101",
    company: "Johnson Properties",
    source: "Website",
    tags: ["High Priority", "Penthouse"],
    projectId: "1",
    projectName: "Sunset Heights",
    probability: 10,
    expectedCloseDate: new Date("2024-03-15").toISOString(),
    priority: "High",
    createdAt: new Date("2024-01-15").toISOString(),
    updatedAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: "opp-2",
    tenantId: "tenant-1",
    name: "Villa Investment",
    amount: 380000,
    status: "Open",
    stage: "New Leads",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-2",
    ownerUserName: "Jane Smith",
    contactName: "Michael Chen",
    contactEmail: "m.chen@email.com",
    contactPhone: "+1 555-0102",
    company: "Chen Investments",
    source: "Referral",
    tags: ["Investment", "Villa"],
    projectId: "2",
    projectName: "Villa Royale",
    probability: 10,
    expectedCloseDate: new Date("2024-03-20").toISOString(),
    priority: "Medium",
    createdAt: new Date("2024-01-16").toISOString(),
    updatedAt: new Date("2024-01-16").toISOString(),
  },
  {
    id: "opp-3",
    tenantId: "tenant-1",
    name: "Ocean View Apartment",
    amount: 420000,
    status: "Open",
    stage: "Qualified",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Emily Rodriguez",
    contactEmail: "emily.r@email.com",
    contactPhone: "+1 555-0103",
    company: "Rodriguez Family",
    source: "Open House",
    tags: ["Ocean View", "Family"],
    projectId: "3",
    projectName: "Ocean View",
    unitId: "unit-301",
    unitCode: "A-301",
    probability: 30,
    expectedCloseDate: new Date("2024-04-10").toISOString(),
    priority: "Medium",
    createdAt: new Date("2024-01-10").toISOString(),
    updatedAt: new Date("2024-01-18").toISOString(),
  },
  {
    id: "opp-4",
    tenantId: "tenant-1",
    name: "Downtown Loft Purchase",
    amount: 510000,
    status: "Open",
    stage: "Qualified",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-2",
    ownerUserName: "Jane Smith",
    contactName: "David Kim",
    contactEmail: "d.kim@email.com",
    contactPhone: "+1 555-0104",
    company: "Kim Enterprises",
    source: "Social",
    tags: ["Downtown", "Loft"],
    projectId: "4",
    projectName: "Downtown Lofts",
    probability: 30,
    expectedCloseDate: new Date("2024-04-15").toISOString(),
    priority: "High",
    createdAt: new Date("2024-01-12").toISOString(),
    updatedAt: new Date("2024-01-20").toISOString(),
  },
  {
    id: "opp-5",
    tenantId: "tenant-1",
    name: "Sunset Heights Unit",
    amount: 390000,
    status: "Open",
    stage: "Proposal",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Lisa Wang",
    contactEmail: "lisa.wang@email.com",
    contactPhone: "+1 555-0105",
    company: "Wang Holdings",
    source: "Agent",
    tags: ["Proposal Sent"],
    projectId: "1",
    projectName: "Sunset Heights",
    unitId: "unit-205",
    unitCode: "B-205",
    offerNumber: "OFF-2024-001",
    probability: 50,
    expectedCloseDate: new Date("2024-05-01").toISOString(),
    priority: "Medium",
    createdAt: new Date("2024-01-08").toISOString(),
    updatedAt: new Date("2024-01-22").toISOString(),
  },
  {
    id: "opp-6",
    tenantId: "tenant-1",
    name: "Villa Royale Investment",
    amount: 340000,
    status: "Open",
    stage: "Proposal",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-2",
    ownerUserName: "Jane Smith",
    contactName: "James Brown",
    contactEmail: "j.brown@email.com",
    contactPhone: "+1 555-0106",
    company: "Brown Capital",
    source: "Cold Call",
    tags: ["Investment", "Proposal"],
    projectId: "2",
    projectName: "Villa Royale",
    offerNumber: "OFF-2024-002",
    probability: 50,
    expectedCloseDate: new Date("2024-05-05").toISOString(),
    priority: "Low",
    createdAt: new Date("2024-01-05").toISOString(),
    updatedAt: new Date("2024-01-23").toISOString(),
  },
  {
    id: "opp-7",
    tenantId: "tenant-1",
    name: "Ocean View Premium",
    amount: 460000,
    status: "Open",
    stage: "Negotiation",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Maria Garcia",
    contactEmail: "maria.g@email.com",
    contactPhone: "+1 555-0107",
    company: "Garcia Real Estate",
    source: "Website",
    tags: ["Negotiation", "Premium"],
    projectId: "3",
    projectName: "Ocean View",
    unitId: "unit-401",
    unitCode: "A-401",
    offerNumber: "OFF-2024-003",
    requestedService: "Full Furnishing",
    probability: 70,
    expectedCloseDate: new Date("2024-06-01").toISOString(),
    priority: "High",
    createdAt: new Date("2024-01-03").toISOString(),
    updatedAt: new Date("2024-01-25").toISOString(),
  },
  {
    id: "opp-8",
    tenantId: "tenant-1",
    name: "Downtown Premium Loft",
    amount: 520000,
    status: "Open",
    stage: "Negotiation",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-2",
    ownerUserName: "Jane Smith",
    contactName: "Robert Taylor",
    contactEmail: "r.taylor@email.com",
    contactPhone: "+1 555-0108",
    company: "Taylor Properties",
    source: "Referral",
    tags: ["Premium", "Negotiation"],
    projectId: "4",
    projectName: "Downtown Lofts",
    unitId: "unit-502",
    unitCode: "C-502",
    offerNumber: "OFF-2024-004",
    probability: 70,
    expectedCloseDate: new Date("2024-06-10").toISOString(),
    priority: "High",
    createdAt: new Date("2024-01-02").toISOString(),
    updatedAt: new Date("2024-01-26").toISOString(),
  },
  {
    id: "opp-9",
    tenantId: "tenant-1",
    name: "Sunset Heights Penthouse",
    amount: 470000,
    status: "Closed",
    stage: "Closed Won",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Jennifer Lee",
    contactEmail: "jennifer.lee@email.com",
    contactPhone: "+1 555-0109",
    company: "Lee Family Trust",
    source: "Open House",
    tags: ["Won", "Penthouse"],
    projectId: "1",
    projectName: "Sunset Heights",
    unitId: "unit-ph1",
    unitCode: "PH-1",
    offerNumber: "OFF-2024-005",
    probability: 100,
    expectedCloseDate: new Date("2024-01-28").toISOString(),
    priority: "High",
    createdAt: new Date("2023-12-15").toISOString(),
    updatedAt: new Date("2024-01-28").toISOString(),
  },
  {
    id: "opp-10",
    tenantId: "tenant-1",
    name: "Villa Royale Luxury",
    amount: 630000,
    status: "Closed",
    stage: "Closed Won",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-2",
    ownerUserName: "Jane Smith",
    contactName: "Thomas Wilson",
    contactEmail: "t.wilson@email.com",
    contactPhone: "+1 555-0110",
    company: "Wilson Investments",
    source: "Agent",
    tags: ["Won", "Luxury"],
    projectId: "2",
    projectName: "Villa Royale",
    unitId: "unit-villa3",
    unitCode: "V-3",
    offerNumber: "OFF-2024-006",
    probability: 100,
    expectedCloseDate: new Date("2024-01-30").toISOString(),
    priority: "High",
    createdAt: new Date("2023-12-20").toISOString(),
    updatedAt: new Date("2024-01-30").toISOString(),
  },
  {
    id: "opp-11",
    tenantId: "tenant-1",
    name: "Budget Ocean View",
    amount: 280000,
    status: "Closed",
    stage: "Closed Lost",
    pipeline: "Sales Pipeline",
    ownerUserId: "user-1",
    ownerUserName: "John Doe",
    contactName: "Patricia Miller",
    contactEmail: "p.miller@email.com",
    contactPhone: "+1 555-0111",
    company: "Miller LLC",
    source: "Website",
    tags: ["Lost", "Budget"],
    projectId: "3",
    projectName: "Ocean View",
    probability: 0,
    expectedCloseDate: new Date("2024-01-20").toISOString(),
    priority: "Low",
    lossReason: "Budget constraints",
    createdAt: new Date("2024-01-05").toISOString(),
    updatedAt: new Date("2024-01-20").toISOString(),
  },
];

const mockActivities: ActivityLog[] = [
  {
    id: "act-1",
    opportunityId: "opp-1",
    userId: "user-1",
    userName: "John Doe",
    action: "created",
    details: "Opportunity created from website inquiry",
    timestamp: new Date("2024-01-15T10:00:00").toISOString(),
  },
  {
    id: "act-2",
    opportunityId: "opp-1",
    userId: "user-1",
    userName: "John Doe",
    action: "added_note",
    details: "Initial call completed. Client interested in penthouse units.",
    timestamp: new Date("2024-01-15T14:30:00").toISOString(),
  },
];

export async function listOpportunitiesByPipeline(
  pipeline: string,
  tenantId: string
): Promise<Opportunity[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockOpportunities.filter(
    (opp) => opp.pipeline === pipeline && opp.tenantId === tenantId
  );
}

export async function getOpportunityById(id: string): Promise<Opportunity | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockOpportunities.find((opp) => opp.id === id) || null;
}

export async function createOpportunity(
  input: Partial<Opportunity>
): Promise<Opportunity> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const newOpportunity: Opportunity = {
    id: `opp-${Date.now()}`,
    tenantId: input.tenantId || "tenant-1",
    name: input.name || "",
    amount: input.amount || 0,
    status: input.status || "Open",
    stage: input.stage || "New Leads",
    pipeline: input.pipeline || "Sales Pipeline",
    ownerUserId: input.ownerUserId,
    followerUserIds: input.followerUserIds || [],
    contactName: input.contactName,
    contactEmail: input.contactEmail,
    contactPhone: input.contactPhone,
    company: input.company,
    source: input.source,
    tags: input.tags || [],
    offerNumber: input.offerNumber,
    requestedService: input.requestedService,
    projectId: input.projectId,
    projectName: input.projectName,
    unitId: input.unitId,
    unitCode: input.unitCode,
    attachments: input.attachments || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  mockOpportunities.push(newOpportunity);
  return newOpportunity;
}

export async function updateOpportunity(
  id: string,
  patch: Partial<Opportunity>
): Promise<Opportunity> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockOpportunities.findIndex((opp) => opp.id === id);
  if (index === -1) {
    throw new Error("Opportunity not found");
  }
  mockOpportunities[index] = {
    ...mockOpportunities[index],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  return mockOpportunities[index];
}

export async function moveOpportunity(
  id: string,
  newStage: OpportunityStage
): Promise<Opportunity> {
  return updateOpportunity(id, { stage: newStage });
}

export async function uploadOpportunityAttachment(
  id: string,
  file: File
): Promise<{ id: string; name: string; url: string }> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const attachment = {
    id: `att-${Date.now()}`,
    name: file.name,
    url: URL.createObjectURL(file),
  };
  const opportunity = mockOpportunities.find((opp) => opp.id === id);
  if (opportunity) {
    opportunity.attachments = [...(opportunity.attachments || []), attachment];
  }
  return attachment;
}

export async function getOpportunityActivities(
  opportunityId: string
): Promise<ActivityLog[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockActivities.filter((act) => act.opportunityId === opportunityId);
}

export async function addOpportunityNote(
  opportunityId: string,
  note: string,
  userId: string,
  userName: string
): Promise<ActivityLog> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const activity: ActivityLog = {
    id: `act-${Date.now()}`,
    opportunityId,
    userId,
    userName,
    action: "added_note",
    details: note,
    timestamp: new Date().toISOString(),
  };
  mockActivities.push(activity);
  return activity;
}
