export type Client = {
    id: string;
    name: string;
    email: string;
    phone: string;
    phoneCountryCode?: string;
    status: "active" | "prospect" | "inactive";
    projectId?: string;
    projectName?: string;
    avatar?: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
  };
  