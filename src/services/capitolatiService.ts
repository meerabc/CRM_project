import { Capitolato, CapitolatoFormData } from "@/types/capitolato";

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate unique ID
const generateId = () => `cap-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Mock capitolati data
const mockCapitolati: Capitolato[] = [
  {
    id: "cap-1",
    name: "Capitolato Standard",
    description: "Base configuration for residential units",
    active: true,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    groups: [
      { id: "grp-1", name: "Flooring", room: "Living Room" },
      { id: "grp-2", name: "Flooring", room: "Kitchen" },
      { id: "grp-3", name: "Kitchen", room: "Kitchen" },
      { id: "grp-4", name: "Bathroom", room: "Bathroom" },
      { id: "grp-5", name: "Lighting", room: "All Rooms" },
    ],
    options: [
      // Flooring - Living Room
      { id: "opt-1", groupId: "grp-1", label: "Oak Parquet", priceDelta: 0 },
      { id: "opt-2", groupId: "grp-1", label: "Marble Flooring", priceDelta: 2500 },
      { id: "opt-3", groupId: "grp-1", label: "Ceramic Tiles", priceDelta: -500 },
      // Flooring - Kitchen
      { id: "opt-4", groupId: "grp-2", label: "Porcelain Tiles", priceDelta: 0 },
      { id: "opt-5", groupId: "grp-2", label: "Natural Stone", priceDelta: 1800 },
      // Kitchen
      { id: "opt-6", groupId: "grp-3", label: "Standard Kitchen Package", priceDelta: 0 },
      { id: "opt-7", groupId: "grp-3", label: "Premium Kitchen Package", priceDelta: 8000 },
      { id: "opt-8", groupId: "grp-3", label: "Luxury Kitchen Package", priceDelta: 15000 },
      // Bathroom
      { id: "opt-9", groupId: "grp-4", label: "Basic Bathroom Finish", priceDelta: 0 },
      { id: "opt-10", groupId: "grp-4", label: "Luxury Bathroom Finish", priceDelta: 5000 },
      // Lighting
      { id: "opt-11", groupId: "grp-5", label: "Standard Lighting Package", priceDelta: 0 },
      { id: "opt-12", groupId: "grp-5", label: "Designer Lighting Package", priceDelta: 3500 },
    ],
  },
  {
    id: "cap-2",
    name: "Capitolato Premium",
    description: "High-end configuration with luxury finishes",
    active: true,
    createdAt: "2024-02-01T10:00:00Z",
    updatedAt: "2024-02-01T10:00:00Z",
    groups: [
      { id: "grp-p1", name: "Flooring", room: "Living Room" },
      { id: "grp-p2", name: "Flooring", room: "Kitchen" },
      { id: "grp-p3", name: "Kitchen", room: "Kitchen" },
      { id: "grp-p4", name: "Bathroom", room: "Bathroom" },
      { id: "grp-p5", name: "Lighting", room: "All Rooms" },
      { id: "grp-p6", name: "Smart Home", room: "All Rooms" },
    ],
    options: [
      // Flooring - Living Room
      { id: "opt-p1", groupId: "grp-p1", label: "Premium Hardwood", priceDelta: 5000 },
      { id: "opt-p2", groupId: "grp-p1", label: "Italian Marble", priceDelta: 8000 },
      { id: "opt-p3", groupId: "grp-p1", label: "Engineered Oak", priceDelta: 3000 },
      // Flooring - Kitchen
      { id: "opt-p4", groupId: "grp-p2", label: "Luxury Porcelain", priceDelta: 2500 },
      { id: "opt-p5", groupId: "grp-p2", label: "Granite", priceDelta: 4000 },
      // Kitchen
      { id: "opt-p6", groupId: "grp-p3", label: "Designer Kitchen", priceDelta: 20000 },
      { id: "opt-p7", groupId: "grp-p3", label: "Bespoke Kitchen", priceDelta: 35000 },
      // Bathroom
      { id: "opt-p8", groupId: "grp-p4", label: "Premium Bathroom Suite", priceDelta: 8000 },
      { id: "opt-p9", groupId: "grp-p4", label: "Spa Bathroom Experience", priceDelta: 15000 },
      // Lighting
      { id: "opt-p10", groupId: "grp-p5", label: "Premium Lighting System", priceDelta: 6000 },
      { id: "opt-p11", groupId: "grp-p5", label: "Architectural Lighting", priceDelta: 10000 },
      // Smart Home
      { id: "opt-p12", groupId: "grp-p6", label: "Basic Smart Home", priceDelta: 4000 },
      { id: "opt-p13", groupId: "grp-p6", label: "Advanced Smart Home", priceDelta: 12000 },
    ],
  },
];

export const capitolatiService = {
  /**
   * Get all capitolati
   */
  async listCapitolati(): Promise<Capitolato[]> {
    await delay(300);
    return [...mockCapitolati].sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  },

  /**
   * Get capitolato by ID
   */
  async getCapitolato(id: string): Promise<Capitolato | null> {
    await delay(200);
    return mockCapitolati.find(c => c.id === id) || null;
  },

  /**
   * Create new capitolato
   */
  async createCapitolato(data: CapitolatoFormData): Promise<Capitolato> {
    await delay(400);
    
    const now = new Date().toISOString();
    const newCapitolato: Capitolato = {
      id: generateId(),
      name: data.name,
      description: data.description,
      active: data.active,
      groups: data.groups.map(g => ({ 
        id: g.id || generateId(),
        name: g.name,
        room: g.room,
      })),
      options: data.options.map(o => ({ 
        id: o.id || generateId(),
        groupId: o.groupId,
        label: o.label,
        thumbnailUrl: o.thumbnailUrl,
        priceDelta: o.priceDelta,
      })),
      createdAt: now,
      updatedAt: now,
    };

    mockCapitolati.push(newCapitolato);
    return newCapitolato;
  },

  /**
   * Update capitolato
   */
  async updateCapitolato(id: string, data: Partial<CapitolatoFormData>): Promise<Capitolato> {
    await delay(400);
    
    const index = mockCapitolati.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error("Capitolato not found");
    }

    const updated: Capitolato = {
      ...mockCapitolati[index],
      name: data.name ?? mockCapitolati[index].name,
      description: data.description ?? mockCapitolati[index].description,
      active: data.active ?? mockCapitolati[index].active,
      groups: data.groups ? data.groups.map(g => ({ 
        id: g.id || generateId(),
        name: g.name,
        room: g.room,
      })) : mockCapitolati[index].groups,
      options: data.options ? data.options.map(o => ({ 
        id: o.id || generateId(),
        groupId: o.groupId,
        label: o.label,
        thumbnailUrl: o.thumbnailUrl,
        priceDelta: o.priceDelta,
      })) : mockCapitolati[index].options,
      updatedAt: new Date().toISOString(),
    };

    mockCapitolati[index] = updated;
    return updated;
  },

  /**
   * Toggle capitolato active status
   */
  async toggleCapitolato(id: string, active: boolean): Promise<Capitolato> {
    await delay(200);
    
    const index = mockCapitolati.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error("Capitolato not found");
    }

    mockCapitolati[index] = {
      ...mockCapitolati[index],
      active,
      updatedAt: new Date().toISOString(),
    };

    return mockCapitolati[index];
  },

  /**
   * Duplicate capitolato
   */
  async duplicateCapitolato(id: string): Promise<Capitolato> {
    await delay(300);
    
    const original = mockCapitolati.find(c => c.id === id);
    if (!original) {
      throw new Error("Capitolato not found");
    }

    const now = new Date().toISOString();
    const duplicate: Capitolato = {
      ...original,
      id: generateId(),
      name: `${original.name} (Copy)`,
      active: false,
      createdAt: now,
      updatedAt: now,
    };

    mockCapitolati.push(duplicate);
    return duplicate;
  },

  /**
   * Delete capitolato
   */
  async deleteCapitolato(id: string): Promise<void> {
    await delay(200);
    
    const index = mockCapitolati.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error("Capitolato not found");
    }

    mockCapitolati.splice(index, 1);
  },

  /**
   * Upsert project-specific capitolato configuration
   */
  async upsertProjectCapitolato(projectId: string, capitolato: any): Promise<void> {
    await delay(300);
    // In a real implementation, this would store the project-specific capitolato
    console.log(`Saved capitolato for project ${projectId}:`, capitolato);
  },

  /**
   * Get project-specific capitolato configuration
   */
  async getProjectCapitolato(projectId: string): Promise<any | null> {
    await delay(200);
    // In a real implementation, this would retrieve the project-specific capitolato
    return null;
  },
};
