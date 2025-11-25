import { z } from "zod";

// Unit status enum
export const UnitStatus = {
  AVAILABLE: "available",
  RESERVED: "reserved",
  SOLD: "sold",
} as const;

export type UnitStatusType = typeof UnitStatus[keyof typeof UnitStatus];

// Pipeline stage enum
export const PipelineStage = {
  CONTACT: "contact",
  VISIT: "visit",
  OFFER: "offer",
  CONTRACT: "contract",
  CLOSED: "closed",
} as const;

export type PipelineStageType = typeof PipelineStage[keyof typeof PipelineStage];

// Configuration option interface
export interface ConfigurationOption {
  group: string;
  optionId: string;
  optionLabel: string;
  thumbnailUrl?: string;
}

// Unit item interface
export interface UnitItem {
  id: string;
  code: string;
  floor: number;
  surface: number;
  price: number;
  status: UnitStatusType;
  currentStage: PipelineStageType;
  clientName?: string;
}

// Unit detail interface (extends UnitItem)
export interface UnitDetail extends UnitItem {
  projectId: string;
  projectName: string;
  configurations: ConfigurationOption[];
  progressPct: number;
}

// Project pipeline summary
export interface ProjectPipelineSummary {
  contact: number;
  visit: number;
  offer: number;
  contract: number;
  closed: number;
}

// Unit assets interface
export interface UnitAssets {
  floorplanUrl?: string;
  configuratorUrl?: string;
  virtualTourUrl?: string;
  interactivePlanUrl?: string;
}

// Units status summary
export interface UnitsStatusSummary {
  available: number;
  reserved: number;
  sold: number;
}
