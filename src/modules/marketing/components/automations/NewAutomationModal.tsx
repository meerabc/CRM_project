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
import { Card } from "@/components/ui/card";
import {
  UserPlus,
  Tag,
  TrendingUp,
  CheckCircle,
  Calendar,
  FileText,
  Mail,
  MousePointerClick,
  Globe,
  MessageSquare,
  AlertCircle,
  FileUp,
  CheckSquare,
  Hammer,
  Activity,
} from "lucide-react";

interface NewAutomationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NewAutomationModal({ open, onOpenChange }: NewAutomationModalProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [selectedTrigger, setSelectedTrigger] = useState("");
  const navigate = useNavigate();

  const triggers = [
    {
      category: "Lead Triggers",
      items: [
        { id: "lead-created", label: "New Lead Created", icon: UserPlus },
        { id: "lead-tagged", label: "Lead Tagged", icon: Tag },
        { id: "lead-stage", label: "Lead Enters Pipeline Stage", icon: TrendingUp },
        { id: "funnel-step", label: "Lead Completes Funnel Step", icon: CheckCircle },
        { id: "appointment", label: "Lead Books Appointment", icon: Calendar },
        { id: "form-submit", label: "Lead Form Submission", icon: FileText },
      ],
    },
    {
      category: "Marketing Triggers",
      items: [
        { id: "email-open", label: "Email Opened", icon: Mail },
        { id: "email-click", label: "Email Clicked", icon: MousePointerClick },
        { id: "form-abandon", label: "Form Abandoned", icon: AlertCircle },
        { id: "page-view", label: "Website Page Viewed", icon: Globe },
      ],
    },
    {
      category: "AI Agent Triggers",
      items: [
        { id: "ai-conversation", label: "New AI Conversation Started", icon: MessageSquare },
        { id: "ai-qualified", label: "Qualified Lead Detected", icon: CheckCircle },
        { id: "ai-escalation", label: "AI Escalation Event", icon: AlertCircle },
      ],
    },
    {
      category: "Project/Cantiere Triggers",
      items: [
        { id: "doc-upload", label: "New Document Uploaded", icon: FileUp },
        { id: "sal-approved", label: "New SAL Approved", icon: CheckSquare },
        { id: "variant-created", label: "New Variant Created", icon: Hammer },
        { id: "progress-update", label: "New Cantiere Progress Update", icon: Activity },
      ],
    },
  ];

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    }
  };

  const handleCreateAutomation = () => {
    // Navigate to builder
    navigate("/marketing/automations/builder/new");
    onOpenChange(false);
    // Reset
    setStep(1);
    setName("");
    setProject("");
    setSelectedTrigger("");
  };

  const handleClose = () => {
    onOpenChange(false);
    setStep(1);
    setName("");
    setProject("");
    setSelectedTrigger("");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "New Automation" : "Choose Trigger"}
          </DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="automation-name">Automation Name</Label>
              <Input
                id="automation-name"
                placeholder="e.g., New Lead Welcome Sequence"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="project">Associate to Project (Optional)</Label>
              <Select value={project} onValueChange={setProject}>
                <SelectTrigger id="project">
                  <SelectValue placeholder="Select project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residenza-aurora">Residenza Aurora</SelectItem>
                  <SelectItem value="torre-moderna">Torre Moderna</SelectItem>
                  <SelectItem value="villaggio-verde">Villaggio Verde</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleNext} disabled={!name}>
                Next
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            {triggers.map((category) => (
              <div key={category.category} className="space-y-3">
                <h3 className="font-semibold text-foreground">{category.category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {category.items.map((trigger) => {
                    const Icon = trigger.icon;
                    return (
                      <Card
                        key={trigger.id}
                        className={`p-4 cursor-pointer transition-colors hover:border-primary ${
                          selectedTrigger === trigger.id ? "border-primary bg-accent" : ""
                        }`}
                        onClick={() => setSelectedTrigger(trigger.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-primary" />
                          <span className="text-sm font-medium">{trigger.label}</span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button onClick={handleCreateAutomation} disabled={!selectedTrigger}>
                Create Automation
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
