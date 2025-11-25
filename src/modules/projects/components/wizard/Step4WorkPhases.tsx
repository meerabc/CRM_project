import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WizardData } from "../../pages/ProjectWizardPage";
import { Hammer, Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface Step4Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

const DEFAULT_PHASES = [
  { name: "Excavation", subPhases: [] },
  { name: "Structures", subPhases: [] },
  { name: "Masonry", subPhases: [] },
  { name: "MEP (Systems)", subPhases: [] },
  { name: "Finishes", subPhases: [] },
  { name: "External Works", subPhases: [] },
  { name: "Testing & Delivery", subPhases: [] },
];

export default function Step4WorkPhases({ data, onChange }: Step4Props) {
  const [expandedPhases, setExpandedPhases] = useState<string[]>([]);

  // Initialize with default phases if empty
  const phases = data.workPhases.length > 0 ? data.workPhases : DEFAULT_PHASES;
  if (data.workPhases.length === 0) {
    onChange({ workPhases: DEFAULT_PHASES });
  }

  const togglePhase = (phaseName: string) => {
    setExpandedPhases((prev) =>
      prev.includes(phaseName)
        ? prev.filter((p) => p !== phaseName)
        : [...prev, phaseName]
    );
  };

  const addSubPhase = (phaseIndex: number) => {
    const updated = [...phases];
    updated[phaseIndex].subPhases.push({
      name: "",
      startDate: "",
      endDate: "",
    });
    onChange({ workPhases: updated });
  };

  const updateSubPhase = (
    phaseIndex: number,
    subPhaseIndex: number,
    field: "name" | "startDate" | "endDate",
    value: string
  ) => {
    const updated = [...phases];
    updated[phaseIndex].subPhases[subPhaseIndex] = {
      ...updated[phaseIndex].subPhases[subPhaseIndex],
      [field]: value,
    };
    onChange({ workPhases: updated });
  };

  const removeSubPhase = (phaseIndex: number, subPhaseIndex: number) => {
    const updated = [...phases];
    updated[phaseIndex].subPhases = updated[phaseIndex].subPhases.filter(
      (_, i) => i !== subPhaseIndex
    );
    onChange({ workPhases: updated });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <Hammer className="h-6 w-6 text-secondary" />
          Work Phases Structure
        </h2>
        <p className="text-muted-foreground">
          Define construction timeline with macro-phases and custom sub-phases
        </p>
      </div>

      <div className="space-y-3">
        {phases.map((phase, phaseIndex) => {
          const isExpanded = expandedPhases.includes(phase.name);
          const subPhaseCount = phase.subPhases.length;

          return (
            <Collapsible
              key={phase.name}
              open={isExpanded}
              onOpenChange={() => togglePhase(phase.name)}
            >
              <div className="border border-border rounded-lg overflow-hidden">
                <CollapsibleTrigger asChild>
                  <div className="flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="font-medium">{phase.name}</span>
                      {subPhaseCount > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {subPhaseCount} sub-phase{subPhaseCount !== 1 ? "s" : ""}
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        addSubPhase(phaseIndex);
                        if (!isExpanded) togglePhase(phase.name);
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Sub-phase
                    </Button>
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="p-4 space-y-3">
                    {phase.subPhases.length === 0 ? (
                      <div className="text-center py-6 text-muted-foreground">
                        No sub-phases defined. Add custom sub-phases to track detailed work.
                      </div>
                    ) : (
                      phase.subPhases.map((subPhase, subPhaseIndex) => (
                        <div
                          key={subPhaseIndex}
                          className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 border border-border rounded-lg bg-card"
                        >
                          <div className="md:col-span-5">
                            <Label className="text-xs text-muted-foreground mb-1">
                              Sub-phase Name
                            </Label>
                            <Input
                              value={subPhase.name}
                              onChange={(e) =>
                                updateSubPhase(
                                  phaseIndex,
                                  subPhaseIndex,
                                  "name",
                                  e.target.value
                                )
                              }
                              placeholder="e.g., Foundation prep"
                            />
                          </div>
                          <div className="md:col-span-3">
                            <Label className="text-xs text-muted-foreground mb-1">
                              Start Date
                            </Label>
                            <Input
                              type="date"
                              value={subPhase.startDate}
                              onChange={(e) =>
                                updateSubPhase(
                                  phaseIndex,
                                  subPhaseIndex,
                                  "startDate",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="md:col-span-3">
                            <Label className="text-xs text-muted-foreground mb-1">
                              End Date
                            </Label>
                            <Input
                              type="date"
                              value={subPhase.endDate}
                              onChange={(e) =>
                                updateSubPhase(
                                  phaseIndex,
                                  subPhaseIndex,
                                  "endDate",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="md:col-span-1 flex items-end">
                            <Button
                              onClick={() => removeSubPhase(phaseIndex, subPhaseIndex)}
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          );
        })}
      </div>

      <div className="p-4 border border-border rounded-lg bg-muted/20">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> These macro-phases are standard for construction projects.
          You can add custom sub-phases to track detailed work activities within each phase.
        </p>
      </div>
    </div>
  );
}
