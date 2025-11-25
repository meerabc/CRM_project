import { useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import TemplateLibraryTab from "./TemplateLibraryTab";
import { useNavigate } from "react-router-dom";

type NewPageModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function NewPageModal({ open, onOpenChange }: NewPageModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [pageName, setPageName] = useState("");
  const [pageType, setPageType] = useState("landing");
  const [project, setProject] = useState("");
  const [funnel, setFunnel] = useState("");

  const handleNext = () => {
    if (step === 1 && pageName) {
      setStep(2);
    }
  };

  const handleStartBlank = () => {
    navigate("/marketing/websites-landing/builder/new");
    onOpenChange(false);
  };

  const handleReset = () => {
    setStep(1);
    setPageName("");
    setPageType("landing");
    setProject("");
    setFunnel("");
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        onOpenChange(isOpen);
        if (!isOpen) handleReset();
      }}
    >
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "Create New Page" : "Choose Template"}
          </DialogTitle>
          <DialogDescription>
            {step === 1
              ? "Configure your page settings"
              : "Select a template to start from, or create a blank page"}
          </DialogDescription>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="pageName">Page Name *</Label>
              <Input
                id="pageName"
                placeholder="e.g., Torre Milano Launch Page"
                value={pageName}
                onChange={(e) => setPageName(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>Page Type</Label>
              <RadioGroup value={pageType} onValueChange={setPageType}>
                <Card
                  className={`p-4 cursor-pointer transition-all ${
                    pageType === "landing"
                      ? "ring-2 ring-primary bg-accent/50"
                      : "hover:bg-accent/20"
                  }`}
                  onClick={() => setPageType("landing")}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="landing" id="landing" />
                    <div>
                      <Label htmlFor="landing" className="cursor-pointer font-semibold">
                        Landing Page
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Single page focused on conversion
                      </p>
                    </div>
                  </div>
                </Card>

                <Card
                  className={`p-4 cursor-pointer transition-all ${
                    pageType === "mini-site"
                      ? "ring-2 ring-primary bg-accent/50"
                      : "hover:bg-accent/20"
                  }`}
                  onClick={() => setPageType("mini-site")}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="mini-site" id="mini-site" />
                    <div>
                      <Label htmlFor="mini-site" className="cursor-pointer font-semibold">
                        Multi-section Website
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Multiple pages with navigation
                      </p>
                    </div>
                  </div>
                </Card>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="project">Associate to Project (Optional)</Label>
              <Select value={project} onValueChange={setProject}>
                <SelectTrigger id="project">
                  <SelectValue placeholder="Select a project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="torre-milano">Torre Milano</SelectItem>
                  <SelectItem value="marina-bay">Marina Bay</SelectItem>
                  <SelectItem value="verde-residenze">Verde Residenze</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="funnel">Used in Funnel (Optional)</Label>
              <Select value={funnel} onValueChange={setFunnel}>
                <SelectTrigger id="funnel">
                  <SelectValue placeholder="Select a funnel..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lead-gen">Lead Generation</SelectItem>
                  <SelectItem value="property-inquiry">Property Inquiry</SelectItem>
                  <SelectItem value="open-house">Open House Registration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleNext} disabled={!pageName}>
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="font-semibold text-foreground">{pageName}</h3>
                <p className="text-sm text-muted-foreground capitalize">
                  {pageType.replace("-", " ")}
                </p>
              </div>
              <Button variant="outline" onClick={handleStartBlank}>
                Start from Blank
              </Button>
            </div>

            <TemplateLibraryTab />

            <div className="flex gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
