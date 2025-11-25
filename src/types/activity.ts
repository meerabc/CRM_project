export type ActivityType = 
  | "call" 
  | "email" 
  | "meeting" 
  | "action" 
  | "note" 
  | "stage_change"
  | "CALL"
  | "EMAIL"
  | "VISIT"
  | "TASK";

export type ActivityStatus = "OPEN" | "COMPLETED" | "CANCELED";
export type ActivityPriority = "Low" | "Medium" | "High";

export type Activity = {
  id: string;
  type: ActivityType;
  relatedType: "Opportunity" | "Unit";
  relatedId: string;
  relatedName?: string;
  actionName?: string;
  title: string;
  description?: string;
  notes?: string;
  performedBy: string;
  performedByName: string;
  createdAt: string;
  updatedAt?: string;
  priority?: ActivityPriority;
  // Scheduling fields
  dueAt?: string;
  startAt?: string;
  endAt?: string;
  assigneeId?: string;
  assigneeName?: string;
  status?: ActivityStatus;
  location?: string;
  guests?: string[];
  // Attachments
  attachments?: Array<{
    id: string;
    name: string;
    url: string;
    mime: string;
    size: number;
  }>;
  metadata?: {
    oldStage?: string;
    newStage?: string;
    projectId?: string;
    projectName?: string;
    unitId?: string;
    unitCode?: string;
  };
};

export type StageAction = {
  id: string;
  label: string;
  description: string;
  newStage?: string;
  icon: string;
};

export const opportunityStageActions: Record<string, StageAction[]> = {
  "New Leads": [
    {
      id: "call_contact",
      label: "Call Contact",
      description: "Log a call with the prospect",
      icon: "Phone",
    },
    {
      id: "schedule_visit",
      label: "Schedule Visit",
      description: "Arrange a property viewing",
      icon: "Calendar",
    },
    {
      id: "send_intro",
      label: "Send Intro Email",
      description: "Send initial property information",
      icon: "Mail",
    },
  ],
  "Qualified": [
    {
      id: "send_quote",
      label: "Send Quote",
      description: "Send pricing proposal",
      newStage: "Proposal",
      icon: "FileText",
    },
    {
      id: "configure_options",
      label: "Configure Options",
      description: "Set up unit configuration",
      icon: "Settings",
    },
    {
      id: "follow_up",
      label: "Follow Up",
      description: "Check in with prospect",
      icon: "MessageSquare",
    },
  ],
  "Proposal": [
    {
      id: "negotiate",
      label: "Start Negotiation",
      description: "Begin negotiation phase",
      newStage: "Negotiation",
      icon: "HandshakeIcon",
    },
    {
      id: "request_feedback",
      label: "Request Feedback",
      description: "Ask for proposal review",
      icon: "MessageCircle",
    },
    {
      id: "send_updated_quote",
      label: "Send Updated Quote",
      description: "Revise and resend proposal",
      icon: "RefreshCw",
    },
  ],
  "Negotiation": [
    {
      id: "request_documents",
      label: "Request Documents",
      description: "Request client documentation",
      icon: "FileCheck",
    },
    {
      id: "send_contract",
      label: "Send Contract",
      description: "Send final contract for signature",
      newStage: "Closed Won",
      icon: "FileSignature",
    },
    {
      id: "follow_up_negotiation",
      label: "Follow Up",
      description: "Continue negotiation",
      icon: "MessageSquare",
    },
  ],
  "Closed Won": [
    {
      id: "archive",
      label: "Archive",
      description: "Archive completed deal",
      icon: "Archive",
    },
    {
      id: "export_contract",
      label: "Export Contract",
      description: "Download contract documents",
      icon: "Download",
    },
    {
      id: "create_new_opp",
      label: "Create New Opportunity",
      description: "Start related opportunity",
      icon: "Plus",
    },
  ],
  "Closed Lost": [
    {
      id: "reopen",
      label: "Reopen Opportunity",
      description: "Move back to active pipeline",
      newStage: "New Leads",
      icon: "RotateCcw",
    },
    {
      id: "record_loss",
      label: "Record Loss Reason",
      description: "Document why deal was lost",
      icon: "AlertCircle",
    },
  ],
};

export const unitStageActions: Record<string, StageAction[]> = {
  "contact": [
    {
      id: "call_prospect",
      label: "Call Contact",
      description: "Initial call with prospect",
      icon: "Phone",
    },
    {
      id: "schedule_visit",
      label: "Schedule Visit",
      description: "Arrange unit viewing",
      newStage: "visit",
      icon: "Calendar",
    },
    {
      id: "send_info",
      label: "Send Unit Info",
      description: "Email unit details",
      icon: "Mail",
    },
  ],
  "visit": [
    {
      id: "send_quote",
      label: "Send Quote",
      description: "Provide pricing",
      newStage: "offer",
      icon: "FileText",
    },
    {
      id: "configure_unit",
      label: "Configure Options",
      description: "Set up customizations",
      icon: "Settings",
    },
    {
      id: "follow_up_visit",
      label: "Follow Up",
      description: "Check after viewing",
      icon: "MessageSquare",
    },
  ],
  "offer": [
    {
      id: "negotiate_terms",
      label: "Negotiate",
      description: "Discuss terms",
      icon: "HandshakeIcon",
    },
    {
      id: "send_contract",
      label: "Send Contract",
      description: "Provide contract draft",
      newStage: "contract",
      icon: "FileSignature",
    },
    {
      id: "revise_offer",
      label: "Revise Offer",
      description: "Update pricing/terms",
      icon: "RefreshCw",
    },
  ],
  "contract": [
    {
      id: "request_documents",
      label: "Request Documents",
      description: "Collect client paperwork",
      icon: "FileCheck",
    },
    {
      id: "finalize_sale",
      label: "Finalize Sale",
      description: "Complete transaction",
      newStage: "closed",
      icon: "CheckCircle",
    },
    {
      id: "follow_up_contract",
      label: "Follow Up",
      description: "Check contract status",
      icon: "MessageSquare",
    },
  ],
  "closed": [
    {
      id: "archive_unit",
      label: "Archive",
      description: "Archive completed unit",
      icon: "Archive",
    },
    {
      id: "export_docs",
      label: "Export Documents",
      description: "Download all documents",
      icon: "Download",
    },
  ],
};
