import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import Step1BasicInfo from "../components/wizard/Step1BasicInfo";
import Step2Stakeholders from "../components/wizard/Step2Stakeholders";
import Step3Economics from "../components/wizard/Step3Economics";
import Step4WorkPhases from "../components/wizard/Step4WorkPhases";
import Step5SalesConfig from "../components/wizard/Step5SalesConfig";
import Step6OperationalRules from "../components/wizard/Step6OperationalRules";
import Step7Summary from "../components/wizard/Step7Summary";

export interface WizardData {
  // Step 1 - Basic Info
  projectName: string;
  address: string;
  projectType: "new-build" | "renovation" | "conversion";
  description: string;
  startDate: string;
  endDate: string;
  projectStatus: string;
  totalUnits: number;
  commercialDescription: string;
  visibleToSales: boolean;

  // Step 2 - Stakeholders
  developer: string;
  generalContractor: string;
  projectManager: string;
  safetyCoordinator: string;
  realEstateAgency: string;
  assignedAgents: string[];

  // Step 3 - Economics
  totalBudget: number;
  marginTarget: number;
  financingType: string;
  costBreakdown: { category: string; amount: number }[];
  salFrequency: string;
  reportingFrequency: string;

  // Step 4 - Work Phases
  workPhases: {
    name: string;
    subPhases: { name: string; startDate: string; endDate: string }[];
  }[];

  // Step 5 - Sales Config
  renders: string[];
  virtualTours: string[];
  brochures: string[];
  units: {
    code: string;
    floor: number;
    surface: number;
    price: number;
    status: string;
  }[];

  // Step 6 - Operational Rules
  mandatoryVisitRegistration: boolean;
  safetyChecklist: string[];
  automaticAlerts: {
    delays: boolean;
    overbudget: boolean;
    expiredDocs: boolean;
  };
  permissions: {
    technical: string[];
    economic: string[];
    sales: string[];
  };
}

const STEPS = [
  { id: 1, title: "Basic Info", description: "Project fundamentals" },
  { id: 2, title: "Stakeholders", description: "Team & roles" },
  { id: 3, title: "Economics", description: "Budget & financing" },
  { id: 4, title: "Work Phases", description: "Construction timeline" },
  { id: 5, title: "Sales Config", description: "Media & units" },
  { id: 6, title: "Operational Rules", description: "Policies & permissions" },
  { id: 7, title: "Summary", description: "Review & confirm" },
];

export default function ProjectWizardPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState<WizardData>({
    projectName: "",
    address: "",
    projectType: "new-build",
    description: "",
    startDate: "",
    endDate: "",
    projectStatus: "design",
    totalUnits: 0,
    commercialDescription: "",
    visibleToSales: true,
    developer: "Tecma Developer Corp.",
    generalContractor: "",
    projectManager: "",
    safetyCoordinator: "",
    realEstateAgency: "",
    assignedAgents: [],
    totalBudget: 0,
    marginTarget: 0,
    financingType: "loan",
    costBreakdown: [],
    salFrequency: "monthly",
    reportingFrequency: "weekly",
    workPhases: [],
    renders: [],
    virtualTours: [],
    brochures: [],
    units: [],
    mandatoryVisitRegistration: true,
    safetyChecklist: [],
    automaticAlerts: {
      delays: true,
      overbudget: true,
      expiredDocs: true,
    },
    permissions: {
      technical: [],
      economic: [],
      sales: [],
    },
  });

  const updateWizardData = (data: Partial<WizardData>) => {
    setWizardData((prev) => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    try {
      // Import the project service
      const { projectService } = await import("@/services/projectService");
      
      // Create the project with all wizard data
      const createdProject = await projectService.createProject(wizardData);
      
      toast({
        title: "Construction Project Created",
        description: `${wizardData.projectName} has been successfully created.`,
      });
      
      // Navigate to the construction site detail page
      navigate(`/construction/sites/${createdProject.id}`);
    } catch (error) {
      console.error("Failed to create project:", error);
      toast({
        title: "Error",
        description: "Failed to create construction project",
        variant: "destructive",
      });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1BasicInfo data={wizardData} onChange={updateWizardData} />;
      case 2:
        return <Step2Stakeholders data={wizardData} onChange={updateWizardData} />;
      case 3:
        return <Step3Economics data={wizardData} onChange={updateWizardData} />;
      case 4:
        return <Step4WorkPhases data={wizardData} onChange={updateWizardData} />;
      case 5:
        return <Step5SalesConfig data={wizardData} onChange={updateWizardData} />;
      case 6:
        return <Step6OperationalRules data={wizardData} onChange={updateWizardData} />;
      case 7:
        return <Step7Summary data={wizardData} />;
      default:
        return null;
    }
  };

  const progressPercentage = (currentStep / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-background sm:p-8 space-y-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <BreadcrumbNav
          items={[
            { label: "Construction", href: "/construction/sites" },
            { label: "New Construction Project", href: "" },
          ]}
        />

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-medium text-foreground mb-2">
              New Construction Project
            </h1>
            <p className="text-muted-foreground">
              Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].title}
            </p>
          </div>
          <Button variant="ghost" onClick={() => navigate("/construction/sites")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progressPercentage} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id === currentStep ? "text-primary font-medium" : ""
                } ${step.id < currentStep ? "text-secondary" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
                    step.id < currentStep
                      ? "bg-secondary text-secondary-foreground"
                      : step.id === currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id < currentStep ? <Check className="h-4 w-4" /> : step.id}
                </div>
                <span className="hidden md:block text-center">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardContent className="p-8">{renderStep()}</CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {currentStep < STEPS.length ? (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Check className="mr-2 h-4 w-4" />
              Create Construction Project
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
