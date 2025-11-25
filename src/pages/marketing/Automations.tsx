import { Workflow, Plus, Search, Play, Pause, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NewAutomationModal from "@/modules/marketing/components/automations/NewAutomationModal";
import RunHistoryModal from "@/modules/marketing/components/automations/RunHistoryModal";

const mockAutomations = [
  {
    id: "1",
    name: "New Lead Welcome Sequence",
    status: "active" as const,
    trigger: "When a new lead enters funnel 'Property Launch'",
    totalRuns: 342,
    lastRun: "2024-01-15 14:32",
    project: "Residenza Aurora",
  },
  {
    id: "2",
    name: "Lead Qualification Follow-Up",
    status: "active" as const,
    trigger: "When lead completes AI qualification",
    totalRuns: 128,
    lastRun: "2024-01-15 11:20",
    project: null,
  },
  {
    id: "3",
    name: "Document Upload Notification",
    status: "paused" as const,
    trigger: "When new document uploaded to project",
    totalRuns: 89,
    lastRun: "2024-01-14 16:45",
    project: "Torre Moderna",
  },
];

export default function Automations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedAutomationForHistory, setSelectedAutomationForHistory] = useState<string | null>(null);
  const navigate = useNavigate();

  const filteredAutomations = mockAutomations.filter((automation) =>
    automation.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (id: string) => {
    navigate(`/marketing/automations/builder/${id}`);
  };

  const handleDuplicate = (id: string) => {
    console.log("Duplicate automation:", id);
  };

  const handleToggleStatus = (id: string) => {
    console.log("Toggle status for:", id);
  };

  const handleViewRuns = (id: string) => {
    setSelectedAutomationForHistory(id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete automation:", id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Workflow className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Automations</h1>
          </div>
          <p className="text-muted-foreground">
            Create workflows to automate marketing, sales and project-related tasks.
          </p>
        </div>
        <Button onClick={() => setIsNewModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Automation
        </Button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search automations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Automations Grid */}
      {filteredAutomations.length === 0 ? (
        <Card className="p-12 text-center">
          <Workflow className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No automations yet</h3>
          <p className="text-muted-foreground mb-4">
            Automate your lead flows, marketing communications, and project operations.
          </p>
          <Button onClick={() => setIsNewModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create First Automation
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAutomations.map((automation) => (
            <Card key={automation.id} className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <h3 className="font-semibold text-foreground">{automation.name}</h3>
                  <Badge variant={automation.status === "active" ? "default" : "secondary"}>
                    {automation.status === "active" ? (
                      <>
                        <Play className="h-3 w-3 mr-1" />
                        Active
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3 mr-1" />
                        Paused
                      </>
                    )}
                  </Badge>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(automation.id)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDuplicate(automation.id)}>
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleToggleStatus(automation.id)}>
                      {automation.status === "active" ? "Pause" : "Resume"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleViewRuns(automation.id)}>
                      View Runs
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDelete(automation.id)}>
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  <span className="font-medium">Trigger:</span> {automation.trigger}
                </p>
                {automation.project && (
                  <p className="text-muted-foreground">
                    <span className="font-medium">Project:</span> {automation.project}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                <span>{automation.totalRuns} runs</span>
                <span>Last: {automation.lastRun}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <NewAutomationModal
        open={isNewModalOpen}
        onOpenChange={setIsNewModalOpen}
      />

      <RunHistoryModal
        open={selectedAutomationForHistory !== null}
        onOpenChange={(open) => !open && setSelectedAutomationForHistory(null)}
        automationId={selectedAutomationForHistory || ""}
      />
    </div>
  );
}
