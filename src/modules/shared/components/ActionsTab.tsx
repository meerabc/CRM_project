import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { StageAction } from "@/types/activity";
import { logAction } from "@/services/activitiesService";
import {
  Phone,
  Calendar,
  Mail,
  FileText,
  Settings,
  MessageSquare,
  HandshakeIcon,
  MessageCircle,
  RefreshCw,
  FileCheck,
  FileSignature,
  Archive,
  Download,
  Plus,
  RotateCcw,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const iconMap: Record<string, any> = {
  Phone,
  Calendar,
  Mail,
  FileText,
  Settings,
  MessageSquare,
  HandshakeIcon,
  MessageCircle,
  RefreshCw,
  FileCheck,
  FileSignature,
  Archive,
  Download,
  Plus,
  RotateCcw,
  AlertCircle,
  CheckCircle,
};

interface ActionsTabProps {
  relatedType: "Opportunity" | "Unit";
  relatedId: string;
  currentStage: string;
  availableActions: StageAction[];
  onStageChange?: (newStage: string) => void;
  onActionComplete?: () => void;
  metadata?: {
    projectId?: string;
    projectName?: string;
  };
}

export function ActionsTab({
  relatedType,
  relatedId,
  currentStage,
  availableActions,
  onStageChange,
  onActionComplete,
  metadata,
}: ActionsTabProps) {
  const [selectedAction, setSelectedAction] = useState<StageAction | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleActionClick = (action: StageAction) => {
    setSelectedAction(action);
    setNotes("");
  };

  const handleExecuteAction = async () => {
    if (!selectedAction) return;

    setLoading(true);
    try {
      // Log the action
      await logAction({
        type: "action",
        relatedType,
        relatedId,
        actionName: selectedAction.label,
        title: selectedAction.label,
        description: notes || selectedAction.description,
        performedBy: "user-1", // TODO: Get from auth context
        performedByName: "John Doe", // TODO: Get from auth context
        metadata: {
          oldStage: currentStage,
          newStage: selectedAction.newStage,
          ...metadata,
        },
      });

      // Update stage if applicable
      if (selectedAction.newStage && onStageChange) {
        onStageChange(selectedAction.newStage);
      }

      toast({
        title: "Action Completed",
        description: selectedAction.newStage
          ? `${selectedAction.label} completed. Stage updated to ${selectedAction.newStage}.`
          : `${selectedAction.label} logged successfully.`,
      });

      setSelectedAction(null);
      setNotes("");
      
      if (onActionComplete) {
        onActionComplete();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to complete action",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Stage */}
      <div className="p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Current Stage</span>
          <Badge variant="outline" className="text-sm">
            {currentStage}
          </Badge>
        </div>
      </div>

      {/* Available Actions */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-foreground">Available Actions</h4>
        <div className="grid gap-3">
          {availableActions.map((action) => {
            const Icon = iconMap[action.icon];
            const isSelected = selectedAction?.id === action.id;

            return (
              <button
                key={action.id}
                onClick={() => handleActionClick(action)}
                className={`p-4 text-left border rounded-lg transition-all hover:border-primary hover:shadow-sm ${
                  isSelected ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <div className="flex items-start gap-3">
                  {Icon && (
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-medium text-foreground">{action.label}</h5>
                      {action.newStage && (
                        <Badge variant="secondary" className="text-xs">
                          → {action.newStage}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Form */}
      {selectedAction && (
        <div className="space-y-4 p-4 border rounded-lg bg-background">
          <div>
            <h4 className="font-semibold text-foreground mb-2">
              Execute: {selectedAction.label}
            </h4>
            <p className="text-sm text-muted-foreground">
              {selectedAction.description}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="action-notes">Notes (optional)</Label>
            <Textarea
              id="action-notes"
              placeholder="Add any additional notes about this action..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleExecuteAction}
              disabled={loading}
              className="flex-1"
            >
              {loading ? "Processing..." : "Complete Action"}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedAction(null);
                setNotes("");
              }}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {availableActions.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No actions available for this stage</p>
        </div>
      )}
    </div>
  );
}
