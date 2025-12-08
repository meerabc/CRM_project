import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Opportunity, OpportunityStage, ActivityLog } from "@/types/opportunity";
import {
  getOpportunityById,
  updateOpportunity,
  getOpportunityActivities,
  addOpportunityNote,
} from "@/services/opportunitiesService";
import { toast } from "@/hooks/use-toast";
import {
  Building2,
  DollarSign,
  Mail,
  Phone,
  User,
  Calendar,
  ExternalLink,
  Loader2,
  FileText,
} from "lucide-react";
import { format } from "date-fns";
import { ActionsTab } from "@/modules/shared/components/ActionsTab";
import { EnhancedActionsTab } from "@/modules/shared/components/EnhancedActionsTab";
import { opportunityStageActions } from "@/types/activity";

interface OpportunityDetailsDrawerProps {
  opportunityId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (opportunity: Opportunity) => void;
}

export function OpportunityDetailsDrawer({
  opportunityId,
  open,
  onOpenChange,
  onUpdate,
}: OpportunityDetailsDrawerProps) {
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [newNote, setNewNote] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (opportunityId && open) {
      loadOpportunity();
      loadActivities();
    }
  }, [opportunityId, open]);

  const loadOpportunity = async () => {
    if (!opportunityId) return;
    setLoading(true);
    try {
      const data = await getOpportunityById(opportunityId);
      setOpportunity(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load opportunity",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadActivities = async () => {
    if (!opportunityId) return;
    try {
      const data = await getOpportunityActivities(opportunityId);
      setActivities(data);
    } catch (error) {
      console.error("Failed to load activities:", error);
    }
  };

  const handleSave = async () => {
    if (!opportunity) return;
    setSaving(true);
    try {
      const updated = await updateOpportunity(opportunity.id, opportunity);
      setOpportunity(updated);
      onUpdate(updated);
      setEditMode(false);
      toast({
        title: "Success",
        description: "Opportunity updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update opportunity",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async () => {
    if (!opportunity || !newNote.trim()) return;
    try {
      const activity = await addOpportunityNote(
        opportunity.id,
        newNote,
        "user-1",
        "John Doe"
      );
      setActivities([activity, ...activities]);
      setNewNote("");
      toast({
        title: "Success",
        description: "Note added successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add note",
        variant: "destructive",
      });
    }
  };

  const handleStageChange = async (newStage: OpportunityStage) => {
    if (!opportunity) return;
    try {
      const updated = await updateOpportunity(opportunity.id, { stage: newStage });
      setOpportunity(updated);
      onUpdate(updated);
      toast({
        title: "Success",
        description: `Opportunity moved to ${newStage}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update stage",
        variant: "destructive",
      });
    }
  };

  if (loading || !opportunity) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
          <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl font-display">{opportunity.name}</SheetTitle>
        </SheetHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          {/* Mobile Dropdown - visible on screens < 640px (sm) */}
          <div className="block sm:hidden">
            <Select value={activeTab} onValueChange={setActiveTab}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="details">Details</SelectItem>
                <SelectItem value="activity">Activity</SelectItem>
                <SelectItem value="actions">Actions</SelectItem>
              </SelectContent>
            </Select>
          </div>
              
          {/* Desktop Tabs - visible on screens >= 640px (sm) */}
          <TabsList className="hidden sm:grid w-full grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6 mt-6">
          {/* Quick Actions */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={editMode ? "default" : "outline"}
              size="sm"
              onClick={() => (editMode ? handleSave() : setEditMode(true))}
              disabled={saving}
            >
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editMode ? "Save Changes" : "Edit"}
            </Button>
            {editMode && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditMode(false);
                  loadOpportunity();
                }}
              >
                Cancel
              </Button>
            )}
          </div>

          {/* Amount and Stage */}
          <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label>Amount</Label>
              {editMode ? (
                <Input
                  type="number"
                  value={opportunity.amount}
                  onChange={(e) =>
                    setOpportunity({
                      ...opportunity,
                      amount: parseFloat(e.target.value),
                    })
                  }
                />
              ) : (
                <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                  <DollarSign className="h-6 w-6" />
                  €{(opportunity.amount / 1000).toFixed(0)}K
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Stage</Label>
              {editMode ? (
                <Select
                  value={opportunity.stage}
                  onValueChange={(value) =>
                    setOpportunity({
                      ...opportunity,
                      stage: value as OpportunityStage,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New Leads">New Leads</SelectItem>
                    <SelectItem value="Qualified">Qualified</SelectItem>
                    <SelectItem value="Proposal">Proposal</SelectItem>
                    <SelectItem value="Negotiation">Negotiation</SelectItem>
                    <SelectItem value="Closed Won">Closed Won</SelectItem>
                    <SelectItem value="Closed Lost">Closed Lost</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge className="text-sm w-fit">{opportunity.stage}</Badge>
              )}
            </div>
          </div>

          <div className="grid grid-col-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-2">
              <Label>Probability</Label>
              {editMode ? (
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={opportunity.probability || ""}
                  onChange={(e) =>
                    setOpportunity({
                      ...opportunity,
                      probability: parseFloat(e.target.value) || undefined,
                    })
                  }
                />
              ) : (
                <div className="text-lg font-semibold">
                  {opportunity.probability !== undefined ? `${opportunity.probability}%` : "-"}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Priority</Label>
              {editMode ? (
                <Select
                  value={opportunity.priority || ""}
                  onValueChange={(value) =>
                    setOpportunity({
                      ...opportunity,
                      priority: value as "Low" | "Medium" | "High",
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge
                  className='w-fit'
                  variant={
                    opportunity.priority === "High"
                      ? "destructive"
                      : opportunity.priority === "Medium"
                      ? "default"
                      : "secondary"
                  }
                >
                  {opportunity.priority || "-"}
                </Badge>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Expected Close</Label>
              {editMode ? (
                <Input
                  type="date"
                  value={
                    opportunity.expectedCloseDate
                      ? opportunity.expectedCloseDate.split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    setOpportunity({
                      ...opportunity,
                      expectedCloseDate: e.target.value
                        ? new Date(e.target.value).toISOString()
                        : undefined,
                    })
                  }
                />
              ) : (
                <div className="text-sm">
                  {opportunity.expectedCloseDate
                    ? format(new Date(opportunity.expectedCloseDate), "MMM dd, yyyy")
                    : "-"}
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            {opportunity.contactName && (
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{opportunity.contactName}</span>
              </div>
            )}
            {opportunity.contactEmail && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a
                  href={`mailto:${opportunity.contactEmail}`}
                  className="text-primary hover:underline"
                >
                  {opportunity.contactEmail}
                </a>
              </div>
            )}
            {opportunity.contactPhone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a
                  href={`tel:${opportunity.contactPhone}`}
                  className="text-primary hover:underline"
                >
                  {opportunity.contactPhone}
                </a>
              </div>
            )}
            {opportunity.company && (
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>{opportunity.company}</span>
              </div>
            )}
          </div>

          <Separator />

          {/* Project & Unit Links */}
          {(opportunity.projectName || opportunity.unitCode) && (
            <>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Linked Property</h3>
                {opportunity.projectName && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span>{opportunity.projectName}</span>
                    </div>
                    {opportunity.projectId && (
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={`/projects/${opportunity.projectId}/details`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
                {opportunity.unitCode && (
                  <div className="text-sm text-muted-foreground">
                    Unit: {opportunity.unitCode}
                  </div>
                )}
              </div>
              <Separator />
            </>
          )}

          {/* Additional Details */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Additional Details</h3>
            {opportunity.source && (
              <div className="text-sm">
                <span className="text-muted-foreground">Source: </span>
                <span>{opportunity.source}</span>
              </div>
            )}
            {opportunity.offerNumber && (
              <div className="text-sm">
                <span className="text-muted-foreground">Offer #: </span>
                <span>{opportunity.offerNumber}</span>
              </div>
            )}
            {opportunity.requestedService && (
              <div className="text-sm">
                <span className="text-muted-foreground">Service: </span>
                <span>{opportunity.requestedService}</span>
              </div>
            )}
            {opportunity.tags && opportunity.tags.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {opportunity.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>
                Created: {format(new Date(opportunity.createdAt), "MMM dd, yyyy")}
              </span>
            </div>
          </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6 mt-6">

          {/* Activity Log */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Activity</h3>

            <div className="space-y-2">
              <Textarea
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows={3}
              />
              <Button onClick={handleAddNote} size="sm" disabled={!newNote.trim()}>
                Add Note
              </Button>
            </div>

            <div className="space-y-3 mt-4">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="border-l-2 border-border pl-4 py-2 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{activity.userName}</span>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(activity.timestamp), "MMM dd, HH:mm")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                  {activity.details && (
                    <p className="text-sm">{activity.details}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
          </TabsContent>

          <TabsContent value="actions" className="space-y-6 mt-6">
            <EnhancedActionsTab
              relatedType="Opportunity"
              relatedId={opportunity.id}
              currentStage={opportunity.stage}
              availableActions={opportunityStageActions[opportunity.stage] || []}
              onStageChange={handleStageChange}
              onActionComplete={loadActivities}
              metadata={{
                projectId: opportunity.projectId,
                projectName: opportunity.projectName,
                unitId: opportunity.unitId,
                unitCode: opportunity.unitCode,
              }}
            />
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
