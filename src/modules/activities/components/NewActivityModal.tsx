import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { createActivity } from "@/services/activitiesService";
import { uploadFile } from "@/services/uploadService";
import { Upload, X, Paperclip } from "lucide-react";

interface NewActivityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  defaultOpportunityId?: string;
  defaultProjectId?: string;
  defaultUnitId?: string;
  editActivityId?: string | null;
  defaultDate?: Date | null;
}

export function NewActivityModal({
  open,
  onOpenChange,
  onSuccess,
  defaultOpportunityId,
  defaultProjectId,
  defaultUnitId,
  editActivityId,
  defaultDate,
}: NewActivityModalProps) {
  const [type, setType] = useState<"CALL" | "EMAIL" | "VISIT" | "TASK">("CALL");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [linkType, setLinkType] = useState<"Opportunity" | "Project">("Opportunity");
  const [opportunityId, setOpportunityId] = useState(defaultOpportunityId || "");
  const [projectId, setProjectId] = useState(defaultProjectId || "");
  const [unitId, setUnitId] = useState(defaultUnitId || "");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [assigneeId, setAssigneeId] = useState("user-1");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  const [attachments, setAttachments] = useState<Array<{ id: string; name: string; url: string; mime: string; size: number }>>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const mockAgents = [
    { id: "user-1", name: "John Doe" },
    { id: "user-2", name: "Jane Smith" },
    { id: "user-3", name: "Mike Johnson" },
  ];

  const mockOpportunities = [
    { id: "opp-1", name: "Penthouse - Sarah M." },
    { id: "opp-2", name: "Villa - Tech Corp" },
  ];

  const mockProjects = [
    { id: "proj-1", name: "Sunset Heights" },
    { id: "proj-2", name: "Ocean View" },
  ];

  useEffect(() => {
    if (open) {
      setType("CALL");
      setTitle("");
      setNotes("");
      setOpportunityId(defaultOpportunityId || "");
      setProjectId(defaultProjectId || "");
      setUnitId(defaultUnitId || "");
      
      // Handle defaultDate for prefilling date/time
      if (defaultDate) {
        const dateStr = defaultDate.toISOString().split("T")[0];
        const timeStr = defaultDate.toTimeString().slice(0, 5);
        setDueDate(dateStr);
        setDueTime(timeStr);
        setStartDate(dateStr);
        setStartTime(timeStr);
        // Set end time 1 hour later
        const endTime = new Date(defaultDate);
        endTime.setHours(endTime.getHours() + 1);
        setEndDate(endTime.toISOString().split("T")[0]);
        setEndTime(endTime.toTimeString().slice(0, 5));
      } else {
        setDueDate("");
        setDueTime("");
        setStartDate("");
        setStartTime("");
        setEndDate("");
        setEndTime("");
      }
      
      setAssigneeId("user-1");
      setLocation("");
      setGuests("");
      setAttachments([]);
    }
  }, [open, defaultOpportunityId, defaultProjectId, defaultUnitId, defaultDate]);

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

  const handleSubmit = async () => {
    // Validation
    const isVisit = type === "VISIT";
    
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

    if (!opportunityId && !projectId) {
      toast({
        title: "Missing link",
        description: "Please link to an Opportunity or Project",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      await createActivity({
        type,
        relatedType: linkType === "Opportunity" ? "Opportunity" : "Unit",
        relatedId: linkType === "Opportunity" ? opportunityId : projectId,
        title: title || `${type} Activity`,
        notes,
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
          projectId: linkType === "Project" ? projectId : undefined,
          unitId: linkType === "Project" ? unitId : undefined,
        },
      });

      toast({
        title: "Activity created",
        description: "Activity has been scheduled successfully",
      });

      onOpenChange(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create activity",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editActivityId ? "Edit Activity" : "New Activity"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Activity Type *</Label>
            <Select value={type} onValueChange={(v: any) => setType(v)}>
              <SelectTrigger id="type">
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

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              className="placeholder:text-sm"
              placeholder="Brief description of activity"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Link to */}
          <div className="space-y-2">
            <Label>Link to</Label>
            <Select value={linkType} onValueChange={(v: any) => setLinkType(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Opportunity">Opportunity</SelectItem>
                <SelectItem value="Project">Project</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {linkType === "Opportunity" && (
            <div className="space-y-2">
              <Label htmlFor="opportunity">Opportunity *</Label>
              <Select value={opportunityId} onValueChange={setOpportunityId}>
                <SelectTrigger id="opportunity">
                  <SelectValue placeholder="Select opportunity" />
                </SelectTrigger>
                <SelectContent>
                  {mockOpportunities.map((opp) => (
                    <SelectItem key={opp.id} value={opp.id}>
                      {opp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {linkType === "Project" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="project">Project *</Label>
                <Select value={projectId} onValueChange={setProjectId}>
                  <SelectTrigger id="project">
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProjects.map((proj) => (
                      <SelectItem key={proj.id} value={proj.id}>
                        {proj.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="unit">Unit (optional)</Label>
                <Input
                  id="unit"
                  className="placeholder:text-sm"
                  placeholder="Unit code"
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                />
              </div>
            </>
          )}

          {/* Visit-specific fields */}
          {type === "VISIT" && (
            <div className="flex flex-col gap-4 p-4 bg-muted/30 rounded-lg">
              <h5 className="font-medium text-sm">Visit Details</h5>
              
              <div className="grid grid-cols-1 gap-4">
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

              <div className="grid grid-cols-1 gap-4">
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

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    className="placeholder:text-sm"
                    placeholder="Meeting location or address"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="guests">Guests (comma-separated emails)</Label>
                  <Input
                    id="guests"
                    className="placeholder:text-[11px] sm:placeholder:text-sm"
                    placeholder="client@email.com, agent@email.com"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Standard date/time (for non-visit) */}
          {type !== "VISIT" && (
            <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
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
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              className="placeholder:text-sm"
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
                onClick={() => document.getElementById("new-activity-upload")?.click()}
              >
                <Upload className="h-4 w-4 mr-2" />
                {uploading ? "Uploading..." : "Upload Files"}
              </Button>
              <span className="text-xs text-muted-foreground">
                Max 10 files, 20MB each
              </span>
            </div>
            <input
              id="new-activity-upload"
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
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? (editActivityId ? "Updating..." : "Creating...") : (editActivityId ? "Update Activity" : "Create Activity")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
