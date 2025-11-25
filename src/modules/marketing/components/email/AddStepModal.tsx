import { useState } from "react";
import { Mail, Clock } from "lucide-react";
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
import { Card } from "@/components/ui/card";

type AddStepModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function AddStepModal({ open, onOpenChange }: AddStepModalProps) {
  const [stepType, setStepType] = useState<"email" | "delay">("email");
  const [delayDays, setDelayDays] = useState("1");
  const [delayHours, setDelayHours] = useState("0");

  const handleSave = () => {
    console.log("Adding step:", { stepType, delayDays, delayHours });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Sequence Step</DialogTitle>
          <DialogDescription>
            Choose the type of step to add to your nurturing sequence
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step Type Selection */}
          <div className="space-y-3">
            <Label>Step Type</Label>
            <RadioGroup value={stepType} onValueChange={(v) => setStepType(v as any)}>
              <Card
                className={`p-4 cursor-pointer transition-all ${
                  stepType === "email" ? "ring-2 ring-primary bg-accent/50" : "hover:bg-accent/20"
                }`}
                onClick={() => setStepType("email")}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value="email" id="email" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Mail className="h-5 w-5 text-primary" />
                      <Label htmlFor="email" className="font-semibold cursor-pointer">
                        Email
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Send an email from a template or create new content
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  stepType === "delay" ? "ring-2 ring-primary bg-accent/50" : "hover:bg-accent/20"
                }`}
                onClick={() => setStepType("delay")}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value="delay" id="delay" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-5 w-5 text-primary" />
                      <Label htmlFor="delay" className="font-semibold cursor-pointer">
                        Delay
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Wait for a specific amount of time before the next step
                    </p>
                  </div>
                </div>
              </Card>
            </RadioGroup>
          </div>

          {/* Delay Configuration */}
          {stepType === "delay" && (
            <div className="space-y-3">
              <Label>Wait Duration</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="days" className="text-sm text-muted-foreground">
                    Days
                  </Label>
                  <Input
                    id="days"
                    type="number"
                    min="0"
                    value={delayDays}
                    onChange={(e) => setDelayDays(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours" className="text-sm text-muted-foreground">
                    Hours
                  </Label>
                  <Input
                    id="hours"
                    type="number"
                    min="0"
                    max="23"
                    value={delayHours}
                    onChange={(e) => setDelayHours(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Email Configuration */}
          {stepType === "email" && (
            <div className="space-y-3">
              <Label>Email Content</Label>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  Choose Template
                </Button>
                <Button variant="outline" className="flex-1">
                  Create New
                </Button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Add Step
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
