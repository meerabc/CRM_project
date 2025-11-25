export type OpportunityStage =
  | "New Leads"
  | "Qualified"
  | "Proposal"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

export type OpportunityPriority = "Low" | "Medium" | "High";

export type OpportunitySource =
  | "Open House"
  | "Website"
  | "Referral"
  | "Social"
  | "Agent"
  | "Cold Call"
  | "Other";

export type Opportunity = {
  id: string;
  tenantId: string;
  name: string;
  amount: number;
  status: "Open" | "Closed";
  stage: OpportunityStage;
  pipeline: string;
  ownerUserId?: string;
  ownerUserName?: string;
  followerUserIds?: string[];
  contactId?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  contactPhoneCountryCode?: string;
  contactPreference?: "Phone call" | "WhatsApp" | "Email";
  company?: string;
  source?: OpportunitySource | string;
  tags?: string[];
  offerNumber?: string;
  requestedService?: string;
  projectId?: string;
  projectName?: string;
  unitId?: string;
  unitCode?: string;
  unitBasePrice?: number;
  capitolatoEstimatedCost?: number;
  attachments?: Array<{ id: string; name: string; url: string }>;
  probability?: number;
  expectedCloseDate?: string;
  priority?: OpportunityPriority;
  lossReason?: string;
  createdAt: string;
  updatedAt: string;
};

export type ActivityLog = {
  id: string;
  opportunityId: string;
  userId: string;
  userName: string;
  action: string;
  details?: string;
  timestamp: string;
};
