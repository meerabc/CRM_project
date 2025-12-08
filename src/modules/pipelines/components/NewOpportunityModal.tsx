import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Opportunity, OpportunityStage } from "@/types/opportunity";
import { createOpportunity } from "@/services/opportunitiesService";
import { projectService } from "@/services/projectService";
import { unitsService } from "@/services/unitsService";
import { Project } from "@/types/project";
import { UnitItem } from "@/types/unit";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface NewOpportunityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (opportunity: Opportunity) => void;
}

export function NewOpportunityModal({
  open,
  onOpenChange,
  onSuccess,
}: NewOpportunityModalProps) {
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [units, setUnits] = useState<UnitItem[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingUnits, setLoadingUnits] = useState(false);
  const [activeTab, setActiveTab] = useState("contact");
  const [formData, setFormData] = useState({
    // Contact Details
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactPhoneCountryCode: "+39",
    contactPreference: "" as "Phone call" | "WhatsApp" | "Email" | "",
    // Opportunity Details
    name: "",
    pipeline: "Sales Pipeline",
    stage: "New Leads" as OpportunityStage,
    status: "Open" as "Open" | "Closed",
    amount: "",
    probability: "",
    expectedCloseDate: "",
    priority: "" as "Low" | "Medium" | "High" | "",
    ownerUserId: "user-1",
    // Context & Links
    company: "",
    source: "",
    tags: "",
    offerNumber: "",
    requestedService: "",
    projectId: "",
    projectName: "",
    unitId: "",
    unitCode: "",
  });

  useEffect(() => {
    if (open) {
      loadProjects();
    }
  }, [open]);

  useEffect(() => {
    if (formData.projectId) {
      loadUnits(formData.projectId);
    } else {
      setUnits([]);
      setFormData(prev => ({ ...prev, unitId: "", unitCode: "" }));
    }
  }, [formData.projectId]);

  const loadProjects = async () => {
    setLoadingProjects(true);
    try {
      const data = await projectService.getProjects({});
      setProjects(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load projects",
        variant: "destructive",
      });
    } finally {
      setLoadingProjects(false);
    }
  };

  const loadUnits = async (projectId: string) => {
    setLoadingUnits(true);
    try {
      const data = await unitsService.listUnits(projectId);
      setUnits(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load units",
        variant: "destructive",
      });
    } finally {
      setLoadingUnits(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      toast({
        title: "Validation Error",
        description: "Opportunity name is required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.amount || parseFloat(formData.amount) < 0) {
      toast({
        title: "Validation Error",
        description: "Valid amount is required",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const selectedProject = projects.find(p => p.id === formData.projectId);
      const selectedUnit = units.find(u => u.id === formData.unitId);

      const opportunity = await createOpportunity({
        tenantId: "tenant-1",
        name: formData.name,
        contactName: formData.contactName || undefined,
        contactEmail: formData.contactEmail || undefined,
        contactPhone: formData.contactPhone || undefined,
        contactPhoneCountryCode: formData.contactPhoneCountryCode || undefined,
        contactPreference: formData.contactPreference || undefined,
        pipeline: formData.pipeline,
        stage: formData.stage,
        status: formData.status,
        amount: parseFloat(formData.amount),
        probability: formData.probability ? parseFloat(formData.probability) : undefined,
        expectedCloseDate: formData.expectedCloseDate || undefined,
        priority: formData.priority || undefined,
        ownerUserId: formData.ownerUserId,
        company: formData.company || undefined,
        source: formData.source || undefined,
        tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()) : [],
        offerNumber: formData.offerNumber || undefined,
        requestedService: formData.requestedService || undefined,
        projectId: formData.projectId || undefined,
        projectName: selectedProject?.name || undefined,
        unitId: formData.unitId || undefined,
        unitCode: selectedUnit?.code || undefined,
      });

      toast({
        title: "Success",
        description: "Opportunity created successfully",
      });

      onSuccess(opportunity);
      onOpenChange(false);
      // Reset form
      setFormData({
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        contactPhoneCountryCode: "+39",
        contactPreference: "",
        name: "",
        pipeline: "Sales Pipeline",
        stage: "New Leads",
        status: "Open",
        amount: "",
        probability: "",
        expectedCloseDate: "",
        priority: "",
        ownerUserId: "user-1",
        company: "",
        source: "",
        tags: "",
        offerNumber: "",
        requestedService: "",
        projectId: "",
        projectName: "",
        unitId: "",
        unitCode: "",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create opportunity",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">New Opportunity</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Mobile Dropdown - visible on screens < 640px (sm) */}
            <div className="block sm:hidden">
              <Select value={activeTab} onValueChange={setActiveTab}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="contact">Contact</SelectItem>
                  <SelectItem value="opportunity">Opportunity</SelectItem>
                  <SelectItem value="context">Context</SelectItem>
                  <SelectItem value="attachments">Attachments</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Desktop Tabs - visible on screens >= 640px (sm) */}
            <TabsList className="hidden sm:grid w-full grid-cols-4">
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="opportunity">Opportunity</TabsTrigger>
              <TabsTrigger value="context">Context</TabsTrigger>
              <TabsTrigger value="attachments">Attachments</TabsTrigger>
            </TabsList>

            <TabsContent value="contact" className="space-y-4 mt-4">
              <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactName">Contact Name</Label>
                  <Input
                    id="contactName"
                    value={formData.contactName}
                    onChange={(e) =>
                      setFormData({ ...formData, contactName: e.target.value })
                    }
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Acme Inc."
                  />
                </div>
              </div>

              <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Email</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, contactEmail: e.target.value })
                    }
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Phone</Label>
                  <div className="flex gap-2">
                    <Select
                      value={formData.contactPhoneCountryCode}
                      onValueChange={(value) =>
                        setFormData({ ...formData, contactPhoneCountryCode: value })
                      }
                    >
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="+39">🇮🇹 +39</SelectItem>
                        <SelectItem value="+1">🇺🇸 +1</SelectItem>
                        <SelectItem value="+44">🇬🇧 +44</SelectItem>
                        <SelectItem value="+33">🇫🇷 +33</SelectItem>
                        <SelectItem value="+49">🇩🇪 +49</SelectItem>
                        <SelectItem value="+34">🇪🇸 +34</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, contactPhone: e.target.value })
                      }
                      placeholder="123 456 7890"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preferred Contact Method</Label>
                <RadioGroup
                  value={formData.contactPreference}
                  onValueChange={(value) =>
                    setFormData({ ...formData, contactPreference: value as any })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Phone call" id="phone" />
                    <Label htmlFor="phone" className="font-normal cursor-pointer">Phone call</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="WhatsApp" id="whatsapp" />
                    <Label htmlFor="whatsapp" className="font-normal cursor-pointer">WhatsApp</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Email" id="email" />
                    <Label htmlFor="email" className="font-normal cursor-pointer">Email</Label>
                  </div>
                </RadioGroup>
              </div>
            </TabsContent>

            <TabsContent value="opportunity" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Opportunity Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter opportunity name"
                  required
                />
              </div>

              <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pipeline">Pipeline</Label>
                  <Select
                    value={formData.pipeline}
                    onValueChange={(value) =>
                      setFormData({ ...formData, pipeline: value })
                    }
                  >
                    <SelectTrigger id="pipeline">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sales Pipeline">Sales Pipeline</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stage">Stage *</Label>
                  <Select
                    value={formData.stage}
                    onValueChange={(value) =>
                      setFormData({ ...formData, stage: value as OpportunityStage })
                    }
                  >
                    <SelectTrigger id="stage">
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
                </div>
              </div>

              <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({ ...formData, status: value as "Open" | "Closed" })
                    }
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (€) *</Label>
                  <Input
                    id="amount"
                    type="number"
                    min="0"
                    step="1000"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="owner">Owner</Label>
                <Select
                  value={formData.ownerUserId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, ownerUserId: value })
                  }
                >
                  <SelectTrigger id="owner">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user-1">John Doe</SelectItem>
                    <SelectItem value="user-2">Jane Smith</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-col-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="probability">Probability (%)</Label>
                  <Input
                    id="probability"
                    type="number"
                    min="0"
                    max="100"
                    step="5"
                    value={formData.probability}
                    onChange={(e) =>
                      setFormData({ ...formData, probability: e.target.value })
                    }
                    placeholder="50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) =>
                      setFormData({ ...formData, priority: value as "Low" | "Medium" | "High" })
                    }
                  >
                    <SelectTrigger id="priority">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedCloseDate">Expected Close Date</Label>
                <Input
                  id="expectedCloseDate"
                  type="date"
                  value={formData.expectedCloseDate}
                  onChange={(e) =>
                    setFormData({ ...formData, expectedCloseDate: e.target.value })
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="context" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="Company name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="source">Source</Label>
                <Select
                  value={formData.source}
                  onValueChange={(value) => setFormData({ ...formData, source: value })}
                >
                  <SelectTrigger id="source">
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open House">Open House</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                    <SelectItem value="Referral">Referral</SelectItem>
                    <SelectItem value="Social">Social</SelectItem>
                    <SelectItem value="Agent">Agent</SelectItem>
                    <SelectItem value="Cold Call">Cold Call</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="High Priority, Penthouse"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="offerNumber">Offer / Quote #</Label>
                <Input
                  id="offerNumber"
                  value={formData.offerNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, offerNumber: e.target.value })
                  }
                  placeholder="OFF-2024-XXX"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requestedService">Requested Service</Label>
                <Select
                  value={formData.requestedService}
                  onValueChange={(value) =>
                    setFormData({ ...formData, requestedService: value })
                  }
                >
                  <SelectTrigger id="requestedService">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full Furnishing">Full Furnishing</SelectItem>
                    <SelectItem value="Partial Furnishing">Partial Furnishing</SelectItem>
                    <SelectItem value="Custom Design">Custom Design</SelectItem>
                    <SelectItem value="Standard Package">Standard Package</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectName">Linked Project</Label>
                <Input
                  id="projectName"
                  value={formData.projectName}
                  onChange={(e) =>
                    setFormData({ ...formData, projectName: e.target.value })
                  }
                  placeholder="Select or enter project name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="unitCode">Linked Unit (optional)</Label>
                <Input
                  id="unitCode"
                  value={formData.unitCode}
                  onChange={(e) =>
                    setFormData({ ...formData, unitCode: e.target.value })
                  }
                  placeholder="Unit code (e.g., A-301)"
                />
              </div>
            </TabsContent>

            <TabsContent value="attachments" className="space-y-4 mt-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Supported formats: PDF, DOC, JPG, PNG (max 10MB)
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mt-6 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Opportunity
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
