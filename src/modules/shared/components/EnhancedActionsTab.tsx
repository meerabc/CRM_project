import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { StageAction } from "@/types/activity";
import { createActivity } from "@/services/activitiesService";
import { uploadFile } from "@/services/uploadService";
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
  Upload,
  X,
  Paperclip,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";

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

interface NextActivity {
  id: string;
  type: string;
  dueAt: string;
  assigneeId: string;
  notes: string;
}

interface EnhancedActionsTabProps {
  relatedType: "Opportunity" | "Unit";
  relatedId: string;
  currentStage: string;
  availableActions: StageAction[];
  onStageChange?: (newStage: string) => void;
  onActionComplete?: () => void;
  metadata?: {
    projectId?: string;
    projectName?: string;
    unitId?: string;
    unitCode?: string;
  };
}

export function EnhancedActionsTab({
  relatedType,
  relatedId,
  currentStage,
  availableActions,
  onStageChange,
  onActionComplete,
  metadata,
}: EnhancedActionsTabProps) {
  const [selectedAction, setSelectedAction] = useState<StageAction | null>(null);
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [assigneeId, setAssigneeId] = useState("user-1");
  const [loading, setLoading] = useState(false);
  const [attachments, setAttachments] = useState<Array<{ id: string; name: string; url: string; mime: string; size: number }>>([]);
  const [uploading, setUploading] = useState(false);
  
  // Visit-specific fields
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  
  // Next activities
  const [nextActivities, setNextActivities] = useState<NextActivity[]>([]);

  const mockAgents = [
    { id: "user-1", name: "John Doe" },
    { id: "user-2", name: "Jane Smith" },
    { id: "user-3", name: "Mike Johnson" },
  ];

  const handleActionClick = (action: StageAction) => {
    setSelectedAction(action);
    setNotes("");
    setDueDate("");
    setDueTime("");
    setAssigneeId("user-1");
    setAttachments([]);
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setLocation("");
    setGuests("");
    setNextActivities([]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        if (file.size > 20 * 1024 * 1024) {
          toast({
            title: "File too large",
            description: `${file.name} exceeds 20MB limit`,
            variant: "destructive",
          });
          continue;
        }

        const result = await uploadFile(file);
        setAttachments((prev) => [...prev, result]);
      }
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Could not upload files",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const addNextActivity = () => {
    setNextActivities((prev) => [
      ...prev,
      {
        id: `next-${Date.now()}`,
        type: "CALL",
        dueAt: "",
        assigneeId: "user-1",
        notes: "",
      },
    ]);
  };

  const removeNextActivity = (id: string) => {
    setNextActivities((prev) => prev.filter((a) => a.id !== id));
  };

  const updateNextActivity = (id: string, field: string, value: string) => {
    setNextActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, [field]: value } : a))
    );
  };

  const handleExecuteAction = async () => {
    if (!selectedAction) return;

    // Validation
    const isVisit = selectedAction.id === "schedule_visit";
    
    if (!isVisit && (!dueDate || !dueTime)) {
      toast({
        title: "Missing required fields",
        description: "Due date and time are required",
        variant: "destructive",
      });
      return;
    }

    if (isVisit && (!startDate || !startTime || !endDate || !endTime)) {
      toast({
        title: "Missing required fields",
        description: "Start and end date/time are required for visits",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    const createdActivities: string[] = [];
    
    try {
      // Create main activity
      const activityType = isVisit ? "VISIT" : selectedAction.id.includes("call") ? "CALL" : selectedAction.id.includes("email") ? "EMAIL" : "TASK";
      
      const mainActivity = await createActivity({
        type: activityType,
        relatedType,
        relatedId,
        title: selectedAction.label,
        notes: notes || selectedAction.description,
        performedBy: assigneeId,
        performedByName: mockAgents.find((a) => a.id === assigneeId)?.name || "Unknown",
        assigneeId,
        assigneeName: mockAgents.find((a) => a.id === assigneeId)?.name,
        status: "OPEN",
        dueAt: isVisit ? undefined : `${dueDate}T${dueTime}`,
        startAt: isVisit ? `${startDate}T${startTime}` : undefined,
        endAt: isVisit ? `${endDate}T${endTime}` : undefined,
        location: isVisit ? location : undefined,
        guests: isVisit && guests ? guests.split(",").map((g) => g.trim()) : undefined,
        attachments: attachments.length > 0 ? attachments : undefined,
        metadata: {
          oldStage: currentStage,
          newStage: selectedAction.newStage,
          ...metadata,
        },
      });
      
      createdActivities.push(mainActivity.id);

      // Create next activities
      for (const nextActivity of nextActivities) {
        if (!nextActivity.dueAt) continue;
        
        const created = await createActivity({
          type: nextActivity.type as any,
          relatedType,
          relatedId,
          title: `Follow-up: ${nextActivity.type}`,
          notes: nextActivity.notes,
          performedBy: nextActivity.assigneeId,
          performedByName: mockAgents.find((a) => a.id === nextActivity.assigneeId)?.name || "Unknown",
          assigneeId: nextActivity.assigneeId,
          assigneeName: mockAgents.find((a) => a.id === nextActivity.assigneeId)?.name,
          status: "OPEN",
          dueAt: nextActivity.dueAt,
          metadata,
        });
        
        createdActivities.push(created.id);
      }

      // Update stage if applicable
      if (selectedAction.newStage && onStageChange) {
        onStageChange(selectedAction.newStage);
      }

      toast({
        title: "Action scheduled",
        description: `${selectedAction.label} and ${nextActivities.length} follow-up activities created`,
        action: (
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              // Undo logic
              for (const id of createdActivities) {
                await import("@/services/activitiesService").then((m) => m.deleteActivity(id));
              }
              toast({
                title: "Undone",
                description: "Activities removed",
              });
            }}
          >
            Undo
          </Button>
        ),
      });

      setSelectedAction(null);
      setNotes("");
      
      if (onActionComplete) {
        onActionComplete();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create activities",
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
              Schedule: {selectedAction.label}
            </h4>
            <p className="text-sm text-muted-foreground">
              {selectedAction.description}
            </p>
          </div>

          {/* Visit-specific fields */}
          {selectedAction.id === "schedule_visit" && (
            <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
              <h5 className="font-medium text-sm">Visit Details</h5>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date *</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start-time">Start Time *</Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="end-date">End Date *</Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-time">End Time *</Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Property address or meeting location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests">Guests (comma-separated emails)</Label>
                <Input
                  id="guests"
                  placeholder="client@email.com, agent@email.com"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Standard fields (for non-visit actions) */}
          {selectedAction.id !== "schedule_visit" && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="due-date">Due Date *</Label>
                <Input
                  id="due-date"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="due-time">Due Time *</Label>
                <Input
                  id="due-time"
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Assignee */}
          <div className="space-y-2">
            <Label htmlFor="assignee">Assignee *</Label>
            <Select value={assigneeId} onValueChange={setAssigneeId}>
              <SelectTrigger id="assignee">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockAgents.map((agent) => (
                  <SelectItem key={agent.id} value={agent.id}>
                    {agent.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="action-notes">Notes</Label>
            <Textarea
              id="action-notes"
              placeholder="Add any additional notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label>Attachments</Label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading || attachments.length >= 10}
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <Upload className="h-4 w-4 mr-2" />
                {uploading ? "Uploading..." : "Upload Files"}
              </Button>
              <span className="text-xs text-muted-foreground">
                Max 10 files, 20MB each
              </span>
            </div>
            <input
              id="file-upload"
              type="file"
              multiple
              accept="image/*,.pdf"
              className="hidden"
              onChange={handleFileUpload}
            />
            
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {attachments.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-2 px-3 py-1 bg-muted rounded-md text-sm"
                  >
                    <Paperclip className="h-3 w-3" />
                    <span className="truncate max-w-[150px]">{file.name}</span>
                    <button
                      onClick={() => removeAttachment(file.id)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Next Activities */}
          <div className="space-y-3 pt-4 border-t">
            <div className="flex items-center justify-between">
              <Label>Next Activities</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addNextActivity}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Next Activity
              </Button>
            </div>

            {nextActivities.map((activity) => (
              <div
                key={activity.id}
                className="p-3 bg-muted/30 rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h6 className="text-sm font-medium">Follow-up Activity</h6>
                  <button
                    onClick={() => removeNextActivity(activity.id)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Type</Label>
                    <Select
                      value={activity.type}
                      onValueChange={(v) => updateNextActivity(activity.id, "type", v)}
                    >
                      <SelectTrigger className="h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CALL">Call</SelectItem>
                        <SelectItem value="EMAIL">Email</SelectItem>
                        <SelectItem value="VISIT">Visit</SelectItem>
                        <SelectItem value="TASK">Task</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs">Due Date/Time</Label>
                    <Input
                      type="datetime-local"
                      className="h-8"
                      value={activity.dueAt}
                      onChange={(e) =>
                        updateNextActivity(activity.id, "dueAt", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">Assignee</Label>
                  <Select
                    value={activity.assigneeId}
                    onValueChange={(v) => updateNextActivity(activity.id, "assigneeId", v)}
                  >
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mockAgents.map((agent) => (
                        <SelectItem key={agent.id} value={agent.id}>
                          {agent.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">Notes</Label>
                  <Input
                    placeholder="Brief note..."
                    className="h-8"
                    value={activity.notes}
                    onChange={(e) =>
                      updateNextActivity(activity.id, "notes", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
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
