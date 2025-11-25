import { useState } from "react";
import { ArrowLeft, Save, Play, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useNavigate, useParams } from "react-router-dom";
import StepsLibrary from "@/modules/marketing/components/funnels/StepsLibrary";
import FunnelCanvas from "@/modules/marketing/components/funnels/FunnelCanvas";
import StepSettings from "@/modules/marketing/components/funnels/StepSettings";
import FunnelAnalytics from "@/modules/marketing/components/funnels/FunnelAnalytics";

export type FunnelStep = {
  id: string;
  type: string;
  label: string;
  config?: any;
};

export default function FunnelBuilder() {
  const navigate = useNavigate();
  const { funnelId } = useParams();
  const [funnelName, setFunnelName] = useState("Torre Milano Launch Funnel");
  const [isActive, setIsActive] = useState(false);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  
  const [steps, setSteps] = useState<FunnelStep[]>([
    {
      id: "step-1",
      type: "landing-page",
      label: "Landing Page",
      config: { page: "Torre Milano Launch" },
    },
    {
      id: "step-2",
      type: "form-submission",
      label: "Lead Form",
      config: { form: "Basic Lead Capture" },
    },
    {
      id: "step-3",
      type: "email",
      label: "Welcome Email",
      config: { template: "Welcome to Torre Milano" },
    },
    {
      id: "step-4",
      type: "wait",
      label: "Wait 2 Days",
      config: { duration: 2, unit: "days" },
    },
  ]);

  const handleAddStep = (stepType: string) => {
    const newStep: FunnelStep = {
      id: `step-${Date.now()}`,
      type: stepType,
      label: getStepLabel(stepType),
      config: {},
    };
    setSteps([...steps, newStep]);
  };

  const handleDeleteStep = (stepId: string) => {
    setSteps(steps.filter((s) => s.id !== stepId));
    if (selectedStep === stepId) {
      setSelectedStep(null);
    }
  };

  const handleUpdateStep = (stepId: string, updates: any) => {
    setSteps(
      steps.map((s) =>
        s.id === stepId ? { ...s, ...updates } : s
      )
    );
  };

  const getStepLabel = (type: string): string => {
    const labels: { [key: string]: string } = {
      "landing-page": "Landing Page",
      "thank-you": "Thank You Page",
      "info-page": "Information Page",
      "multi-form": "Multi-step Form",
      "form-submission": "Lead Form",
      "appointment": "Appointment Booking",
      "cta-button": "Call-to-Action",
      "redirect": "Redirect",
      "email": "Email",
      "sms": "SMS",
      "whatsapp": "WhatsApp",
      "ai-chat": "AI Chat Agent",
      "ai-voice": "AI Voice Agent",
      "wait": "Wait / Delay",
      "condition": "Conditional Branch",
      "ab-split": "A/B Split Test",
    };
    return labels[type] || type;
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <div className="border-b bg-background p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/marketing/funnels")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <input
              type="text"
              value={funnelName}
              onChange={(e) => setFunnelName(e.target.value)}
              className="text-xl font-semibold bg-transparent border-none focus:outline-none focus:ring-0"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="active-toggle">Active</Label>
              <Switch
                id="active-toggle"
                checked={isActive}
                onCheckedChange={setIsActive}
              />
            </div>
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button>
              <Play className="h-4 w-4 mr-2" />
              Activate
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Steps Library */}
        <StepsLibrary onAddStep={handleAddStep} />

        {/* Center Canvas */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto">
            <FunnelCanvas
              steps={steps}
              selectedStep={selectedStep}
              onSelectStep={setSelectedStep}
              onDeleteStep={handleDeleteStep}
              onAddStep={handleAddStep}
            />
          </div>

          {/* Analytics Section */}
          <FunnelAnalytics />
        </div>

        {/* Right Sidebar - Step Settings */}
        {selectedStep && (
          <StepSettings
            step={steps.find((s) => s.id === selectedStep)}
            onUpdate={(updates) => handleUpdateStep(selectedStep, updates)}
            onClose={() => setSelectedStep(null)}
          />
        )}
      </div>
    </div>
  );
}
