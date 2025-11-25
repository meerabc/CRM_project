import { ScrollArea } from "@/components/ui/scroll-area";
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
} from "lucide-react";

type StepsLibraryProps = {
  onAddStep: (stepType: string) => void;
};

const stepCategories = [
  {
    title: "Page-Based Steps",
    steps: [
      { id: "landing-page", label: "Landing Page", icon: Globe },
      { id: "thank-you", label: "Thank You Page", icon: FileText },
      { id: "info-page", label: "Information Page", icon: FileText },
      { id: "multi-form", label: "Multi-step Form", icon: FormInput },
    ],
  },
  {
    title: "Interaction Steps",
    steps: [
      { id: "form-submission", label: "Lead Form", icon: FormInput },
      { id: "appointment", label: "Appointment Booking", icon: Calendar },
      { id: "cta-button", label: "Call-to-Action", icon: MousePointer },
      { id: "redirect", label: "Redirect", icon: ArrowRight },
    ],
  },
  {
    title: "Communication Steps",
    steps: [
      { id: "email", label: "Email", icon: Mail },
      { id: "sms", label: "SMS", icon: MessageSquare },
      { id: "whatsapp", label: "WhatsApp", icon: Phone },
      { id: "ai-chat", label: "AI Chat Agent", icon: Bot },
      { id: "ai-voice", label: "AI Voice Agent", icon: Mic },
    ],
  },
  {
    title: "Logic Steps",
    steps: [
      { id: "wait", label: "Wait / Delay", icon: Clock },
      { id: "condition", label: "Conditional Branch", icon: GitBranch },
      { id: "ab-split", label: "A/B Split Test", icon: Split },
    ],
  },
];

export default function StepsLibrary({ onAddStep }: StepsLibraryProps) {
  return (
    <div className="w-64 border-r bg-background flex flex-col">
      <div className="p-4 border-b">
        <h3 className="font-semibold">Step Types</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Add steps to your funnel
        </p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {stepCategories.map((category) => (
            <div key={category.title} className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                {category.title}
              </h4>
              <div className="space-y-1">
                {category.steps.map((step) => (
                  <Button
                    key={step.id}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => onAddStep(step.id)}
                  >
                    <step.icon className="h-4 w-4 mr-2" />
                    {step.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
