import { X } from "lucide-react";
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
import { ScrollArea } from "@/components/ui/scroll-area";

interface Block {
  id: string;
  type: string;
  label: string;
  config?: any;
}

interface BlockSettingsProps {
  block?: Block;
  onUpdate: (updates: any) => void;
  onClose: () => void;
}

export default function BlockSettings({ block, onUpdate, onClose }: BlockSettingsProps) {
  if (!block) return null;

  const renderSettings = () => {
    switch (block.type) {
      case "send-email":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Email Template</Label>
              <Select
                value={block.config?.template}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, template: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose template..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome">Welcome Email</SelectItem>
                  <SelectItem value="follow-up">Follow-up Email</SelectItem>
                  <SelectItem value="property-update">Property Update</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject</Label>
              <Input
                value={block.config?.subject || ""}
                onChange={(e) =>
                  onUpdate({ config: { ...block.config, subject: e.target.value } })
                }
                placeholder="Email subject..."
              />
            </div>

            <Button variant="outline" className="w-full">
              Edit Email Content
            </Button>
          </div>
        );

      case "send-sms":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                value={block.config?.message || ""}
                onChange={(e) =>
                  onUpdate({ config: { ...block.config, message: e.target.value } })
                }
                placeholder="SMS message..."
                rows={4}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Variables: {"{lead.name}"}, {"{project.name}"}
            </p>
          </div>
        );

      case "wait":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Wait Type</Label>
              <Select
                value={block.config?.unit || "days"}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, unit: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hours">Hours</SelectItem>
                  <SelectItem value="days">Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Duration</Label>
              <Input
                type="number"
                value={block.config?.duration || 1}
                onChange={(e) =>
                  onUpdate({
                    config: { ...block.config, duration: parseInt(e.target.value) },
                  })
                }
              />
            </div>
          </div>
        );

      case "trigger-ai":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>AI Agent</Label>
              <Select
                value={block.config?.agent}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, agent: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose AI agent..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales-assistant">Sales Assistant</SelectItem>
                  <SelectItem value="property-expert">Property Expert</SelectItem>
                  <SelectItem value="support-bot">Support Bot</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Mode</Label>
              <Select
                value={block.config?.mode || "chat"}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, mode: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="voice">Voice</SelectItem>
                  <SelectItem value="chat">Chat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Interaction Type</Label>
              <Select
                value={block.config?.interactionType}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, interactionType: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="qualification">Qualification</SelectItem>
                  <SelectItem value="booking">Appointment Booking</SelectItem>
                  <SelectItem value="faq">FAQ</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "add-tag":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Tag Name</Label>
              <Input
                value={block.config?.tag || ""}
                onChange={(e) =>
                  onUpdate({ config: { ...block.config, tag: e.target.value } })
                }
                placeholder="Enter tag..."
              />
            </div>
          </div>
        );

      case "move-stage":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Pipeline</Label>
              <Select
                value={block.config?.pipeline}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, pipeline: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose pipeline..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales">Sales Pipeline</SelectItem>
                  <SelectItem value="marketing">Marketing Pipeline</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Stage</Label>
              <Select
                value={block.config?.stage}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, stage: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose stage..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="proposal">Proposal</SelectItem>
                  <SelectItem value="negotiation">Negotiation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "condition":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Condition Type</Label>
              <Select
                value={block.config?.conditionType}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, conditionType: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose condition..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tag-exists">Tag Exists</SelectItem>
                  <SelectItem value="field-value">Field Value</SelectItem>
                  <SelectItem value="funnel-step">Funnel Step Completed</SelectItem>
                  <SelectItem value="ai-score">AI Score Over X</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Value</Label>
              <Input
                value={block.config?.value || ""}
                onChange={(e) =>
                  onUpdate({ config: { ...block.config, value: e.target.value } })
                }
                placeholder="Condition value..."
              />
            </div>
          </div>
        );

      case "send-notification":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Recipient</Label>
              <Select
                value={block.config?.recipient}
                onValueChange={(value) =>
                  onUpdate({ config: { ...block.config, recipient: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose recipient..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Channels</Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-channel" className="font-normal">
                    Email
                  </Label>
                  <Switch id="email-channel" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="slack-channel" className="font-normal">
                    Slack
                  </Label>
                  <Switch id="slack-channel" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="whatsapp-channel" className="font-normal">
                    WhatsApp
                  </Label>
                  <Switch id="whatsapp-channel" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-sm text-muted-foreground">
            Settings for this action type will appear here.
          </div>
        );
    }
  };

  return (
    <div className="w-96 border-l bg-background flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Block Settings</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Block Type</Label>
            <p className="font-medium">{block.label}</p>
          </div>

          {renderSettings()}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <Button className="w-full" onClick={onClose}>
          Apply Changes
        </Button>
      </div>
    </div>
  );
}
