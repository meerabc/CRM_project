import { UnitItem, UnitDetail, UnitStatus, PipelineStage } from "@/types/unit";

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock units data
const mockUnits: Record<string, UnitItem[]> = {
  "1": [
    { id: "u1-1", code: "A1", floor: 1, surface: 85, price: 285000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "John Smith" },
    { id: "u1-2", code: "A2", floor: 1, surface: 92, price: 310000, status: UnitStatus.RESERVED, currentStage: PipelineStage.CONTRACT, clientName: "Emma Wilson" },
    { id: "u1-3", code: "B1", floor: 2, surface: 78, price: 265000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.VISIT },
    { id: "u1-4", code: "B2", floor: 2, surface: 85, price: 285000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "Michael Brown" },
    { id: "u1-5", code: "C1", floor: 3, surface: 95, price: 325000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.CONTACT },
  ],
  "2": [
    { id: "u2-1", code: "A1", floor: 1, surface: 120, price: 450000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "Sarah Johnson" },
    { id: "u2-2", code: "A2", floor: 1, surface: 115, price: 430000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.OFFER },
    { id: "u2-3", code: "B1", floor: 2, surface: 125, price: 475000, status: UnitStatus.RESERVED, currentStage: PipelineStage.CONTRACT, clientName: "David Lee" },
  ],
  "3": [
    { id: "u3-1", code: "Villa 1", floor: 1, surface: 250, price: 1850000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.VISIT },
    { id: "u3-2", code: "Villa 2", floor: 1, surface: 280, price: 2100000, status: UnitStatus.RESERVED, currentStage: PipelineStage.OFFER, clientName: "Robert Anderson" },
  ],
  "4": [
    { id: "u4-1", code: "L101", floor: 1, surface: 95, price: 425000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "James Wilson" },
    { id: "u4-2", code: "L102", floor: 1, surface: 88, price: 398000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "Maria Garcia" },
    { id: "u4-3", code: "L103", floor: 1, surface: 92, price: 415000, status: UnitStatus.RESERVED, currentStage: PipelineStage.CONTRACT, clientName: "Thomas Brown" },
    { id: "u4-4", code: "L201", floor: 2, surface: 95, price: 435000, status: UnitStatus.SOLD, currentStage: PipelineStage.CLOSED, clientName: "Linda Martinez" },
    { id: "u4-5", code: "L202", floor: 2, surface: 88, price: 408000, status: UnitStatus.RESERVED, currentStage: PipelineStage.CONTRACT, clientName: "Robert Taylor" },
    { id: "u4-6", code: "L203", floor: 2, surface: 92, price: 425000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.OFFER },
    { id: "u4-7", code: "L301", floor: 3, surface: 95, price: 445000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.VISIT },
    { id: "u4-8", code: "L302", floor: 3, surface: 88, price: 418000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.CONTACT },
    { id: "u4-9", code: "L303", floor: 3, surface: 92, price: 435000, status: UnitStatus.AVAILABLE, currentStage: PipelineStage.CONTACT },
    { id: "u4-10", code: "PH1", floor: 4, surface: 120, price: 598000, status: UnitStatus.RESERVED, currentStage: PipelineStage.OFFER, clientName: "Patricia White" },
  ],
};

// Mock unit details with configurations
const mockUnitDetails: Record<string, UnitDetail> = {
  "u1-1": {
    id: "u1-1",
    projectId: "1",
    projectName: "Sunset Heights Residences",
    code: "A1",
    floor: 1,
    surface: 85,
    price: 285000,
    status: UnitStatus.SOLD,
    currentStage: PipelineStage.CLOSED,
    clientName: "John Smith",
    progressPct: 100,
    configurations: [
      { group: "Flooring", optionId: "floor-oak", optionLabel: "Oak Parquet" },
      { group: "Kitchen", optionId: "kitchen-premium", optionLabel: "Premium Kitchen Package" },
      { group: "Bathroom", optionId: "bath-luxury", optionLabel: "Luxury Bathroom Finish" },
      { group: "Lighting", optionId: "light-design", optionLabel: "Designer Lighting Package" },
    ],
  },
  "u1-2": {
    id: "u1-2",
    projectId: "1",
    projectName: "Sunset Heights Residences",
    code: "A2",
    floor: 1,
    surface: 92,
    price: 310000,
    status: UnitStatus.RESERVED,
    currentStage: PipelineStage.CONTRACT,
    clientName: "Emma Wilson",
    progressPct: 80,
    configurations: [
      { group: "Flooring", optionId: "floor-marble", optionLabel: "Marble Flooring" },
      { group: "Kitchen", optionId: "kitchen-standard", optionLabel: "Standard Kitchen Package" },
      { group: "Bathroom", optionId: "bath-basic", optionLabel: "Basic Bathroom Finish" },
      { group: "Lighting", optionId: "light-standard", optionLabel: "Standard Lighting Package" },
    ],
  },
  "u1-3": {
    id: "u1-3",
    projectId: "1",
    projectName: "Sunset Heights Residences",
    code: "B1",
    floor: 2,
    surface: 78,
    price: 265000,
    status: UnitStatus.AVAILABLE,
    currentStage: PipelineStage.VISIT,
    progressPct: 40,
    configurations: [],
  },
  "u4-1": {
    id: "u4-1",
    projectId: "4",
    projectName: "Downtown Lofts",
    code: "L101",
    floor: 1,
    surface: 95,
    price: 425000,
    status: UnitStatus.SOLD,
    currentStage: PipelineStage.CLOSED,
    clientName: "James Wilson",
    progressPct: 100,
    configurations: [
      { group: "Flooring", optionId: "floor-concrete", optionLabel: "Polished Concrete" },
      { group: "Kitchen", optionId: "kitchen-industrial", optionLabel: "Industrial Kitchen Package" },
      { group: "Bathroom", optionId: "bath-modern", optionLabel: "Modern Bathroom Finish" },
      { group: "Lighting", optionId: "light-industrial", optionLabel: "Industrial Lighting Package" },
    ],
  },
  "u4-2": {
    id: "u4-2",
    projectId: "4",
    projectName: "Downtown Lofts",
    code: "L102",
    floor: 1,
    surface: 88,
    price: 398000,
    status: UnitStatus.SOLD,
    currentStage: PipelineStage.CLOSED,
    clientName: "Maria Garcia",
    progressPct: 100,
    configurations: [
      { group: "Flooring", optionId: "floor-oak", optionLabel: "Oak Parquet" },
      { group: "Kitchen", optionId: "kitchen-premium", optionLabel: "Premium Kitchen Package" },
      { group: "Bathroom", optionId: "bath-luxury", optionLabel: "Luxury Bathroom Finish" },
      { group: "Lighting", optionId: "light-design", optionLabel: "Designer Lighting Package" },
    ],
  },
  "u4-3": {
    id: "u4-3",
    projectId: "4",
    projectName: "Downtown Lofts",
    code: "L103",
    floor: 1,
    surface: 92,
    price: 415000,
    status: UnitStatus.RESERVED,
    currentStage: PipelineStage.CONTRACT,
    clientName: "Thomas Brown",
    progressPct: 80,
    configurations: [
      { group: "Flooring", optionId: "floor-marble", optionLabel: "Marble Flooring" },
      { group: "Kitchen", optionId: "kitchen-standard", optionLabel: "Standard Kitchen Package" },
      { group: "Bathroom", optionId: "bath-basic", optionLabel: "Basic Bathroom Finish" },
      { group: "Lighting", optionId: "light-standard", optionLabel: "Standard Lighting Package" },
    ],
  },
};

export const unitsService = {
  /**
   * Get all units for a specific project
   */
  async listUnits(projectId: string): Promise<UnitItem[]> {
    await delay(300);
    return mockUnits[projectId] || [];
  },

  /**
   * Get detailed information for a specific unit
   */
  async getUnitDetail(projectId: string, unitId: string): Promise<UnitDetail | null> {
    await delay(300);
    
    // Check if we have mock data for this unit
    if (mockUnitDetails[unitId]) {
      return mockUnitDetails[unitId];
    }

    // Generate default unit detail if not in mock data
    const units = mockUnits[projectId] || [];
    const unit = units.find(u => u.id === unitId);
    
    if (!unit) return null;

    return {
      ...unit,
      projectId,
      projectName: mockProjects[projectId] || "Unknown Project",
      progressPct: unit.currentStage === PipelineStage.CLOSED ? 100 : 
                   unit.currentStage === PipelineStage.CONTRACT ? 80 :
                   unit.currentStage === PipelineStage.OFFER ? 60 :
                   unit.currentStage === PipelineStage.VISIT ? 40 : 20,
      configurations: [],
    };
  },

  /**
   * Upsert unit assets (floorplan, configurator, etc.)
   */
  async upsertUnitAssets(projectId: string, unitCode: string, assets: any): Promise<void> {
    await delay(300);
    // In a real implementation, this would store the unit assets
    console.log(`Saved assets for unit ${unitCode} in project ${projectId}:`, assets);
  },
};

// Map project IDs to names for fallback
const mockProjects: Record<string, string> = {
  "1": "Sunset Heights Residences",
  "2": "Ocean View Apartments",
  "3": "Villa Royale",
  "4": "Downtown Lofts",
  "5": "Green Valley Estates",
  "6": "Skyline Towers",
};
