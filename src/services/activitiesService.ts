import { Activity } from "@/types/activity";

// Mock activities storage
const mockActivities: Activity[] = [
  {
    id: "act-1",
    type: "call",
    relatedType: "Opportunity",
    relatedId: "opp-1",
    title: "Initial Call",
    description: "Discussed penthouse requirements",
    performedBy: "user-1",
    performedByName: "John Doe",
    createdAt: new Date("2024-01-15T10:30:00").toISOString(),
  },
  {
    id: "act-2",
    type: "action",
    relatedType: "Opportunity",
    relatedId: "opp-3",
    actionName: "Send Quote",
    title: "Quote Sent",
    description: "Sent pricing proposal to client",
    performedBy: "user-1",
    performedByName: "John Doe",
    createdAt: new Date("2024-01-18T14:20:00").toISOString(),
    metadata: {
      projectName: "Ocean View",
    },
  },
];

export async function listActivities(filters?: {
  relatedType?: "Opportunity" | "Unit";
  relatedId?: string;
  type?: string;
  performedBy?: string;
  dateFrom?: string;
  dateTo?: string;
}): Promise<Activity[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  let filtered = [...mockActivities];
  
  if (filters?.relatedType) {
    filtered = filtered.filter((a) => a.relatedType === filters.relatedType);
  }
  if (filters?.relatedId) {
    filtered = filtered.filter((a) => a.relatedId === filters.relatedId);
  }
  if (filters?.type) {
    filtered = filtered.filter((a) => a.type === filters.type);
  }
  if (filters?.performedBy) {
    filtered = filtered.filter((a) => a.performedBy === filters.performedBy);
  }
  
  return filtered.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function logAction(activity: Omit<Activity, "id" | "createdAt">): Promise<Activity> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const newActivity: Activity = {
    ...activity,
    id: `act-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  mockActivities.unshift(newActivity);
  return newActivity;
}

export async function createActivity(activityInput: Omit<Activity, "id" | "createdAt">): Promise<Activity> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const newActivity: Activity = {
    ...activityInput,
    id: `act-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  mockActivities.unshift(newActivity);
  return newActivity;
}

export async function updateActivity(id: string, patch: Partial<Activity>): Promise<Activity | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  const index = mockActivities.findIndex((a) => a.id === id);
  if (index === -1) return null;
  
  mockActivities[index] = {
    ...mockActivities[index],
    ...patch,
  };
  
  return mockActivities[index];
}

export async function deleteActivity(id: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  const index = mockActivities.findIndex((a) => a.id === id);
  if (index === -1) return false;
  
  mockActivities.splice(index, 1);
  return true;
}

export async function getActivityById(id: string): Promise<Activity | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockActivities.find((a) => a.id === id) || null;
}
