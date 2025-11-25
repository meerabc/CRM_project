import { ScrollArea } from "@/components/ui/scroll-area";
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
import { Switch } from "@/components/ui/switch";
import { X } from "lucide-react";
import type { FunnelStep } from "@/pages/marketing/FunnelBuilder";

type StepSettingsProps = {
  step?: FunnelStep;
  onUpdate: (updates: any) => void;
  onClose: () => void;
};

export default function StepSettings({ step, onUpdate, onClose }: StepSettingsProps) {
  if (!step) return null;

  const renderSettingsForType = () => {
    switch (step.type) {
      case "landing-page":
      case "thank-you":
      case "info-page":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select Page</Label>
              <Select
                value={step.config?.page || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, page: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a page..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="torre-milano">Torre Milano Launch</SelectItem>
                  <SelectItem value="thank-you">Thank You Page</SelectItem>
                  <SelectItem value="info">Property Information</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" className="w-full">
              Edit in Website Builder
            </Button>
            {step.type === "thank-you" && (
              <div className="flex items-center justify-between">
                <Label>Track Conversion</Label>
                <Switch />
              </div>
            )}
          </div>
        );

      case "form-submission":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select Form</Label>
              <Select
                value={step.config?.form || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, form: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a form..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic Lead Capture</SelectItem>
                  <SelectItem value="detailed">Detailed Contact Form</SelectItem>
                  <SelectItem value="appointment">Appointment Request</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Assign Tags</Label>
              <Input placeholder="e.g., qualified-lead" />
            </div>
            <div className="space-y-2">
              <Label>Send to Pipeline Stage</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose stage..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New Lead</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="contact">Contact Made</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label>Trigger Email Sequence</Label>
              <Switch />
            </div>
          </div>
        );

      case "email":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select Email Template</Label>
              <Select
                value={step.config?.template || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, template: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose template..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome">Welcome Email</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                  <SelectItem value="reminder">Reminder</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Subject Line</Label>
              <Input
                value={step.config?.subject || ""}
                onChange={(e) =>
                  onUpdate({ config: { ...step.config, subject: e.target.value } })
                }
                placeholder="Email subject..."
              />
            </div>
            <Button variant="outline" className="w-full">
              Edit Template
            </Button>
          </div>
        );

      case "ai-chat":
      case "ai-voice":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Choose AI Agent</Label>
              <Select
                value={step.config?.agent || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, agent: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agent..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales">Sales Assistant</SelectItem>
                  <SelectItem value="support">Support Agent</SelectItem>
                  <SelectItem value="qualifier">Lead Qualifier</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Objective</Label>
              <Select
                value={step.config?.objective || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, objective: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select objective..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="qualification">Qualification</SelectItem>
                  <SelectItem value="faq">FAQ / Support</SelectItem>
                  <SelectItem value="sales">Sales Assistant</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {step.type === "ai-voice" && (
              <>
                <div className="space-y-2">
                  <Label>Call Mode</Label>
                  <Select defaultValue="outbound">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="outbound">Outbound</SelectItem>
                      <SelectItem value="inbound">Inbound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Script Preview</Label>
                  <Textarea
                    placeholder="Call script..."
                    rows={4}
                    disabled
                    className="resize-none"
                  />
                </div>
              </>
            )}
          </div>
        );

      case "wait":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Wait Duration</Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={step.config?.duration || 1}
                  onChange={(e) =>
                    onUpdate({
                      config: { ...step.config, duration: parseInt(e.target.value) },
                    })
                  }
                  className="flex-1"
                />
                <Select
                  value={step.config?.unit || "days"}
                  onValueChange={(value) =>
                    onUpdate({ config: { ...step.config, unit: value } })
                  }
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hours">Hours</SelectItem>
                    <SelectItem value="days">Days</SelectItem>
                    <SelectItem value="weeks">Weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "condition":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Condition Type</Label>
              <Select
                value={step.config?.conditionType || ""}
                onValueChange={(value) =>
                  onUpdate({ config: { ...step.config, conditionType: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select condition..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tag">Tag Exists</SelectItem>
                  <SelectItem value="field">Field Value</SelectItem>
                  <SelectItem value="funnel">Funnel Step Completed</SelectItem>
                  <SelectItem value="email">Email Opened</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" className="w-full">
              Add Condition
            </Button>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Step Label</Label>
              <Input
                value={step.label}
                onChange={(e) => onUpdate({ label: e.target.value })}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-80 border-l bg-background flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="font-semibold">Step Settings</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <div className="space-y-2">
            <Label>Step Type</Label>
            <div className="text-sm text-muted-foreground">{step.type}</div>
          </div>
          {renderSettingsForType()}
        </div>
      </ScrollArea>
    </div>
  );
}
