import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  DragOverEvent,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  useDndMonitor,
  useDroppable,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Opportunity, OpportunityStage } from "@/types/opportunity";
import { OpportunityCard } from "./OpportunityCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface KanbanBoardProps {
  opportunities: Opportunity[];
  onMoveOpportunity: (id: string, newStage: OpportunityStage) => void;
  onCardClick: (id: string) => void;
}

const STAGES: OpportunityStage[] = [
  "New Leads",
  "Qualified",
  "Proposal",
  "Negotiation",
  "Closed Won",
  "Closed Lost",
];

export function KanbanBoard({
  opportunities,
  onMoveOpportunity,
  onCardClick,
}: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [collapsedStages, setCollapsedStages] = useState<Set<OpportunityStage>>(
    new Set(["Closed Lost"])
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      return;
    }

    const activeOpportunity = opportunities.find((opp) => opp.id === active.id);
    
    if (activeOpportunity) {
      // Check if over is a stage column or an opportunity card
      let targetStage: OpportunityStage | null = null;
      
      // If dropped over a stage column directly
      if (STAGES.includes(over.id as OpportunityStage)) {
        targetStage = over.id as OpportunityStage;
      } else {
        // If dropped over another opportunity, find its stage
        const overOpportunity = opportunities.find((opp) => opp.id === over.id);
        if (overOpportunity) {
          targetStage = overOpportunity.stage;
        }
      }

      if (targetStage && targetStage !== activeOpportunity.stage) {
        onMoveOpportunity(active.id as string, targetStage);
      }
    }

    setActiveId(null);
  };

  const toggleStageCollapse = (stage: OpportunityStage) => {
    const newCollapsed = new Set(collapsedStages);
    if (newCollapsed.has(stage)) {
      newCollapsed.delete(stage);
    } else {
      newCollapsed.add(stage);
    }
    setCollapsedStages(newCollapsed);
  };

  const getOpportunitiesByStage = (stage: OpportunityStage) => {
    return opportunities.filter((opp) => opp.stage === stage);
  };

  const getStageTotal = (stage: OpportunityStage) => {
    const stageOpps = getOpportunitiesByStage(stage);
    const total = stageOpps.reduce((sum, opp) => sum + opp.amount, 0);
    const weighted = stageOpps.reduce(
      (sum, opp) => sum + opp.amount * ((opp.probability || 0) / 100),
      0
    );
    return { count: stageOpps.length, total, weighted };
  };

  const formatAmount = (amount: number) => {
    return `€${(amount / 1000).toFixed(1)}K`;
  };

  const activeOpportunity = opportunities.find((opp) => opp.id === activeId);

  const StageColumn = ({ stage }: { stage: OpportunityStage }) => {
    const { count, total, weighted } = getStageTotal(stage);
    const stageOpps = getOpportunitiesByStage(stage);
    const isCollapsed = collapsedStages.has(stage);
    
    const { setNodeRef, isOver } = useDroppable({
      id: stage,
    });

    return (
      <SortableContext
        id={stage}
        items={stageOpps.map((opp) => opp.id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef}>
          <Card 
            className={`flex flex-col h-[calc(100vh-16rem)] bg-muted/30 transition-colors ${
              isOver ? "ring-2 ring-primary/50 bg-muted/50" : ""
            }`}
          >
            <CardHeader className="pb-3 space-y-0">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stage}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => toggleStageCollapse(stage)}
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="space-y-1 mt-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {count} {count === 1 ? "deal" : "deals"}
                  </Badge>
                  <span className="text-sm font-semibold">
                    {formatAmount(total)}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Weighted: {formatAmount(weighted)}
                </div>
              </div>
            </CardHeader>

            {!isCollapsed && (
              <CardContent className="flex-1 overflow-hidden p-3 pt-0">
                <ScrollArea className="h-full pr-3">
                  <div className="space-y-3">
                    {stageOpps.map((opportunity) => (
                      <SortableOpportunityCard
                        key={opportunity.id}
                        opportunity={opportunity}
                        onClick={() => onCardClick(opportunity.id)}
                      />
                    ))}
                    {stageOpps.length === 0 && (
                      <div className="text-center py-8 text-sm text-muted-foreground">
                        No opportunities
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            )}
          </Card>
        </div>
      </SortableContext>
    );
  };

  const SortableOpportunityCard = ({ 
    opportunity, 
    onClick 
  }: { 
    opportunity: Opportunity; 
    onClick: () => void;
  }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: opportunity.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
        <OpportunityCard
          opportunity={opportunity}
          onClick={onClick}
        />
      </div>
    );
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {STAGES.map((stage) => (
          <StageColumn key={stage} stage={stage} />
        ))}
      </div>

      <DragOverlay>
        {activeId && activeOpportunity ? (
          <OpportunityCard
            opportunity={activeOpportunity}
            onClick={() => {}}
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
