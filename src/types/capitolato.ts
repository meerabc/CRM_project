import { z } from "zod";

// Admin presets for unit configurations
export interface CapitolatoGroup {
  id: string;
  name: string;
  room: string; // e.g., "Living Room", "Kitchen"
}

export interface CapitolatoOption {
  id: string;
  groupId: string;
  label: string;
  thumbnailUrl?: string;
  priceDelta?: number; // additional cost
}

export interface Capitolato {
  id: string;
  name: string;
  description?: string;
  groups: CapitolatoGroup[];
  options: CapitolatoOption[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Materials for project-specific capitolato configuration
export interface CapitolatoMaterial {
  id: string;
  name: string;
  room: string;
  size?: string; // "LxH cm"
  pricePerM2: number;
  imageUrl?: string;
  notes?: string;
}

export interface ProjectCapitolato {
  id: string;
  name: string;
  materials: CapitolatoMaterial[];
  brochureUrl?: string;
  active: boolean;
  isDefault?: boolean; // Flag to mark the default specification set
}

// Validation schemas
export const capitolatoGroupSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Group name is required").max(100),
  room: z.string().trim().min(1, "Room is required").max(100),
});

export const capitolatoOptionSchema = z.object({
  id: z.string().optional(),
  groupId: z.string().min(1, "Group is required"),
  label: z.string().trim().min(1, "Label is required").max(200),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
  priceDelta: z.number().min(-1000000).max(1000000).optional(),
});

export const capitolatoFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  description: z.string().trim().max(500).optional(),
  active: z.boolean(),
  groups: z.array(capitolatoGroupSchema).min(1, "At least one group is required"),
  options: z.array(capitolatoOptionSchema).min(1, "At least one option is required"),
});

export type CapitolatoFormData = z.infer<typeof capitolatoFormSchema>;
