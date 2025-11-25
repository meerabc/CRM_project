import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GitBranch, Mail, Calendar, FileText } from "lucide-react";

type NewFunnelModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const templates = [
  {
    id: "basic-lead",
    name: "Basic Lead Funnel",
    description: "Landing → Email → Appointment",
    icon: GitBranch,
  },
  {
    id: "property-launch",
    name: "Property Launch Funnel",
    description: "Launch page → Form → Follow-up sequence",
    icon: FileText,
  },
  {
    id: "event-registration",
    name: "Event Registration Funnel",
    description: "Event page → Registration → Reminder emails",
    icon: Calendar,
  },
  {
    id: "blank",
    name: "Blank Funnel",
    description: "Start from scratch",
    icon: GitBranch,
  },
];

export default function NewFunnelModal({ open, onOpenChange }: NewFunnelModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [funnelName, setFunnelName] = useState("");
  const [project, setProject] = useState("");
  const [goal, setGoal] = useState("");

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    }
  };

  const handleSelectTemplate = (templateId: string) => {
    // Create a new funnel and navigate to builder
    const funnelId = Date.now().toString();
    navigate(`/marketing/funnels/builder/${funnelId}`);
    onOpenChange(false);
    // Reset state
    setStep(1);
    setFunnelName("");
    setProject("");
    setGoal("");
  };

  const handleClose = () => {
    onOpenChange(false);
    setStep(1);
    setFunnelName("");
    setProject("");
    setGoal("");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "Create New Funnel" : "Choose Template"}
          </DialogTitle>
        </DialogHeader>

        {step === 1 ? (
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="funnel-name">Funnel Name *</Label>
              <Input
                id="funnel-name"
                placeholder="e.g., Torre Milano Launch Funnel"
                value={funnelName}
                onChange={(e) => setFunnelName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="project">Associate to Project (Optional)</Label>
              <Select value={project} onValueChange={setProject}>
                <SelectTrigger id="project">
                  <SelectValue placeholder="Select project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="torre-milano">Torre Milano</SelectItem>
                  <SelectItem value="skyline-residences">Skyline Residences</SelectItem>
                  <SelectItem value="urban-living">Urban Living Complex</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="goal">Goal</Label>
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger id="goal">
                  <SelectValue placeholder="Select goal..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lead-generation">Lead Generation</SelectItem>
                  <SelectItem value="property-launch">Property Launch</SelectItem>
                  <SelectItem value="open-house">Open House</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleNext} disabled={!funnelName}>
                Next
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => (
                <Card
                  key={template.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleSelectTemplate(template.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <template.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-base">{template.name}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{template.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
