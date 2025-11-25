import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import EmailTemplateSelector from "./EmailTemplateSelector";
import EmailEditorStep from "./EmailEditorStep";
import EmailRecipientsStep from "./EmailRecipientsStep";
import EmailScheduleStep from "./EmailScheduleStep";
import EmailReviewStep from "./EmailReviewStep";

type NewEmailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const steps = [
  { id: 1, title: "Choose Template", description: "Select a starting template" },
  { id: 2, title: "Design Email", description: "Customize your email content" },
  { id: 3, title: "Select Recipients", description: "Choose your audience" },
  { id: 4, title: "Schedule", description: "Set delivery time" },
  { id: 5, title: "Review", description: "Confirm and send" },
];

export default function NewEmailModal({ open, onOpenChange }: NewEmailModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [emailData, setEmailData] = useState({
    template: "",
    subject: "",
    content: "",
    recipients: "",
    scheduleType: "now",
    scheduleDate: "",
    scheduleTime: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    console.log("Scheduling email:", emailData);
    onOpenChange(false);
    setCurrentStep(1);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <EmailTemplateSelector
            selectedTemplate={emailData.template}
            onSelectTemplate={(template) => setEmailData({ ...emailData, template })}
          />
        );
      case 2:
        return (
          <EmailEditorStep
            subject={emailData.subject}
            content={emailData.content}
            onSubjectChange={(subject) => setEmailData({ ...emailData, subject })}
            onContentChange={(content) => setEmailData({ ...emailData, content })}
          />
        );
      case 3:
        return (
          <EmailRecipientsStep
            recipients={emailData.recipients}
            onRecipientsChange={(recipients) => setEmailData({ ...emailData, recipients })}
          />
        );
      case 4:
        return (
          <EmailScheduleStep
            scheduleType={emailData.scheduleType}
            scheduleDate={emailData.scheduleDate}
            scheduleTime={emailData.scheduleTime}
            onScheduleTypeChange={(scheduleType) =>
              setEmailData({ ...emailData, scheduleType })
            }
            onScheduleDateChange={(scheduleDate) =>
              setEmailData({ ...emailData, scheduleDate })
            }
            onScheduleTimeChange={(scheduleTime) =>
              setEmailData({ ...emailData, scheduleTime })
            }
          />
        );
      case 5:
        return <EmailReviewStep emailData={emailData} />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Create New Email Campaign</DialogTitle>
          <DialogDescription>
            Step {currentStep} of {steps.length}: {steps[currentStep - 1].description}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between px-2 py-4 border-b">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep > step.id
                      ? "bg-primary text-primary-foreground"
                      : currentStep === step.id
                      ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id}
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium">{step.title}</div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 ${
                    currentStep > step.id ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto py-6">{renderStepContent()}</div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="text-sm text-muted-foreground">
            Step {currentStep} of {steps.length}
          </div>
          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleFinish}>
              <Sparkles className="h-4 w-4 mr-2" />
              Schedule Email
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
