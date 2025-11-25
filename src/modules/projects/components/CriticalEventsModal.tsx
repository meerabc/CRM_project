import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { FileText, Wrench, GitBranch, Shield, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type CriticalEventsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenSiteReport?: () => void;
  onOpenODS?: () => void;
  onOpenVariation?: () => void;
  onOpenSafety?: () => void;
};

export function CriticalEventsModal({
  open,
  onOpenChange,
  onOpenSiteReport,
  onOpenODS,
  onOpenVariation,
  onOpenSafety,
}: CriticalEventsModalProps) {
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [stakeholders, setStakeholders] = useState<string[]>([]);
  const [timelineImpact, setTimelineImpact] = useState("");
  const [budgetImpact, setBudgetImpact] = useState("");
  const [riskLevel, setRiskLevel] = useState("");

  const handleQuickAction = (action: "report" | "ods" | "variation" | "safety") => {
    // Close this modal and open the relevant one
    onOpenChange(false);
    
    switch (action) {
      case "report":
        onOpenSiteReport?.();
        break;
      case "ods":
        onOpenODS?.();
        break;
      case "variation":
        onOpenVariation?.();
        break;
      case "safety":
        onOpenSafety?.();
        break;
    }
  };

  const handleSave = () => {
    // Save logic here
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Report Critical Event</DialogTitle>
          <DialogDescription>
            Document an unexpected or exceptional situation on the construction site
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Event Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Event Information</h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-type">Event Type *</Label>
                <Select value={eventType} onValueChange={setEventType}>
                  <SelectTrigger id="event-type">
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical Issue</SelectItem>
                    <SelectItem value="variation">Variation Request</SelectItem>
                    <SelectItem value="suspension">Work Suspension</SelectItem>
                    <SelectItem value="safety">Safety Incident</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-date">Date *</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the critical event in detail..."
                />
              </div>

              <div className="space-y-2">
                <Label>Photos</Label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Photos
                  </Button>
                  <span className="text-sm text-muted-foreground">0 files selected</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stakeholders">Involved Stakeholders</Label>
                <Select>
                  <SelectTrigger id="stakeholders">
                    <SelectValue placeholder="Select stakeholders" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dl">DL (Direttore Lavori)</SelectItem>
                    <SelectItem value="pm">PM (Project Manager)</SelectItem>
                    <SelectItem value="contractor">Contractor</SelectItem>
                    <SelectItem value="subcontractor">Subcontractor</SelectItem>
                    <SelectItem value="cse">CSE</SelectItem>
                    <SelectItem value="csp">CSP</SelectItem>
                    <SelectItem value="rspp">RSPP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Quick Actions</h3>
            <p className="text-xs text-muted-foreground">
              Create linked documents to address this critical event
            </p>
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction("report")}
              >
                <FileText className="h-4 w-4 mr-2" />
                Create Site Report
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction("ods")}
              >
                <Wrench className="h-4 w-4 mr-2" />
                Issue ODS
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction("variation")}
              >
                <GitBranch className="h-4 w-4 mr-2" />
                Propose Variation
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction("safety")}
              >
                <Shield className="h-4 w-4 mr-2" />
                Update Safety Document
              </Button>
            </div>
          </div>

          {/* Impact Assessment */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Impact Assessment</h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="timeline-impact">Timeline Impact (days)</Label>
                <Input
                  id="timeline-impact"
                  type="number"
                  value={timelineImpact}
                  onChange={(e) => setTimelineImpact(e.target.value)}
                  placeholder="e.g., +5 or -3"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget-impact">Budget Impact (€)</Label>
                <Input
                  id="budget-impact"
                  type="number"
                  value={budgetImpact}
                  onChange={(e) => setBudgetImpact(e.target.value)}
                  placeholder="Estimated cost impact"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="risk-level">Risk Level</Label>
                <Select value={riskLevel} onValueChange={setRiskLevel}>
                  <SelectTrigger id="risk-level">
                    <SelectValue placeholder="Select risk level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Critical Event</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
