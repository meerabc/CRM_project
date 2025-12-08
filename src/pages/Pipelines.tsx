import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, LayoutGrid, Table2 } from "lucide-react";
import { Opportunity, OpportunityStage } from "@/types/opportunity";
import { KanbanBoard } from "@/modules/pipelines/components/KanbanBoard";
import { NewOpportunityModal } from "@/modules/pipelines/components/NewOpportunityModal";
import { OpportunityDetailsDrawer } from "@/modules/pipelines/components/OpportunityDetailsDrawer";
import { OpportunitiesTableView } from "@/modules/pipelines/components/OpportunitiesTableView";
import {
  listOpportunitiesByPipeline,
  moveOpportunity,
} from "@/services/opportunitiesService";
import { toast } from "@/hooks/use-toast";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Pipelines() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [newOpportunityModalOpen, setNewOpportunityModalOpen] = useState(false);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(
    null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [undoTimeout, setUndoTimeout] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadOpportunities();
  }, []);

  const loadOpportunities = async () => {
    setLoading(true);
    try {
      const data = await listOpportunitiesByPipeline("Sales Pipeline", "tenant-1");
      setOpportunities(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load opportunities",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMoveOpportunity = async (id: string, newStage: OpportunityStage) => {
    const previousOpportunities = [...opportunities];
    
    // Optimistic update
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === id ? { ...opp, stage: newStage } : opp))
    );

    // Clear any existing timeout
    if (undoTimeout) {
      clearTimeout(undoTimeout);
    }

    // Set up undo toast
    const { dismiss } = toast({
      title: `Moved to ${newStage}`,
      description: "Click undo to revert",
      action: (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setOpportunities(previousOpportunities);
            dismiss();
            if (undoTimeout) clearTimeout(undoTimeout);
          }}
        >
          Undo
        </Button>
      ),
    });

    // Auto-dismiss and persist after 5 seconds
    const timeout = setTimeout(async () => {
      try {
        await moveOpportunity(id, newStage);
      } catch (error) {
        // Revert on error
        setOpportunities(previousOpportunities);
        toast({
          title: "Error",
          description: "Failed to move opportunity",
          variant: "destructive",
        });
      }
      dismiss();
    }, 5000);

    setUndoTimeout(timeout);
  };

  const handleCardClick = (id: string) => {
    setSelectedOpportunityId(id);
    setDrawerOpen(true);
  };

  const handleNewOpportunitySuccess = (opportunity: Opportunity) => {
    setOpportunities((prev) => [opportunity, ...prev]);
  };

  const handleOpportunityUpdate = (updated: Opportunity) => {
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === updated.id ? updated : opp))
    );
  };

  const filteredOpportunities = opportunities.filter((opp) => {
    const query = searchQuery.toLowerCase();
    return (
      opp.name.toLowerCase().includes(query) ||
      opp.contactName?.toLowerCase().includes(query) ||
      opp.projectName?.toLowerCase().includes(query) ||
      opp.company?.toLowerCase().includes(query)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground mt-4">Loading opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">
            Sales Pipelines
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and manage your sales opportunities
          </p>
        </div>
        <Button onClick={() => setNewOpportunityModalOpen(true)} className="self-end sm:self-auto">
          <Plus className="mr-2 h-4 w-4" />
          New Opportunity
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search opportunities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "kanban" | "table")}>
          <TabsList className='w-full sm:w-auto'>
            <TabsTrigger value="kanban" className="gap-2 w-full sm:w-auto">
              <LayoutGrid className="h-4 w-4" />
              Kanban
            </TabsTrigger>
            <TabsTrigger value="table" className="gap-2 w-full sm:w-auto">
              <Table2 className="h-4 w-4" />
              Table
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {viewMode === "kanban" ? (
        <KanbanBoard
          opportunities={filteredOpportunities}
          onMoveOpportunity={handleMoveOpportunity}
          onCardClick={handleCardClick}
        />
      ) : (
        <OpportunitiesTableView
          opportunities={filteredOpportunities}
          onRowClick={handleCardClick}
        />
      )}

      <NewOpportunityModal
        open={newOpportunityModalOpen}
        onOpenChange={setNewOpportunityModalOpen}
        onSuccess={handleNewOpportunitySuccess}
      />

      <OpportunityDetailsDrawer
        opportunityId={selectedOpportunityId}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onUpdate={handleOpportunityUpdate}
      />
    </div>
  );
}
