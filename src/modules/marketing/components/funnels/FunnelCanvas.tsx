import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Globe,
  FileText,
  FormInput,
  Calendar,
  MousePointer,
  ArrowRight,
  Mail,
  MessageSquare,
  Phone,
  Bot,
  Mic,
  Clock,
  GitBranch,
  Split,
  MoreVertical,
  Plus,
  Trash2,
  Copy,
  ArrowDown,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { FunnelStep } from "@/pages/marketing/FunnelBuilder";

type FunnelCanvasProps = {
  steps: FunnelStep[];
  selectedStep: string | null;
  onSelectStep: (stepId: string) => void;
  onDeleteStep: (stepId: string) => void;
  onAddStep: (stepType: string) => void;
};

const stepIcons: { [key: string]: any } = {
  "landing-page": Globe,
  "thank-you": FileText,
  "info-page": FileText,
  "multi-form": FormInput,
  "form-submission": FormInput,
  "appointment": Calendar,
  "cta-button": MousePointer,
  "redirect": ArrowRight,
  "email": Mail,
  "sms": MessageSquare,
  "whatsapp": Phone,
  "ai-chat": Bot,
  "ai-voice": Mic,
  "wait": Clock,
  "condition": GitBranch,
  "ab-split": Split,
};

export default function FunnelCanvas({
  steps,
  selectedStep,
  onSelectStep,
  onDeleteStep,
  onAddStep,
}: FunnelCanvasProps) {
  const getStepIcon = (type: string) => {
    return stepIcons[type] || FileText;
  };

  return (
    <div className="p-8 bg-muted/30 min-h-full">
      <div className="max-w-4xl mx-auto space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="space-y-4">
            {/* Step Card */}
            <Card
              className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedStep === step.id
                  ? "ring-2 ring-primary"
                  : ""
              }`}
              onClick={() => onSelectStep(step.id)}
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  {(() => {
                    const Icon = getStepIcon(step.type);
                    return <Icon className="h-5 w-5 text-primary" />;
                  })()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{step.label}</h4>
                    <span className="text-xs text-muted-foreground">
                      {step.type}
                    </span>
                  </div>
                  {step.config && Object.keys(step.config).length > 0 && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {JSON.stringify(step.config, null, 2)
                        .replace(/[{}"]/g, "")
                        .substring(0, 60)}
                      ...
                    </p>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onSelectStep(step.id)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        // Duplicate logic would go here
                      }}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteStep(step.id);
                      }}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </Card>

            {/* Add Step Button & Arrow */}
            {index < steps.length - 1 && (
              <div className="flex flex-col items-center">
                <ArrowDown className="h-6 w-6 text-muted-foreground" />
              </div>
            )}

            {index === steps.length - 1 && (
              <div className="flex flex-col items-center gap-2">
                <ArrowDown className="h-6 w-6 text-muted-foreground" />
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => onAddStep("landing-page")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Step
                </Button>
              </div>
            )}
          </div>
        ))}

        {steps.length === 0 && (
          <Card className="p-12">
            <div className="text-center space-y-4">
              <GitBranch className="h-16 w-16 mx-auto text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold mb-2">No steps yet</h3>
                <p className="text-muted-foreground mb-4">
                  Add steps from the library on the left to build your funnel.
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
