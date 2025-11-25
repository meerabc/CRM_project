import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

interface VariationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (data: any) => void;
}

export function VariationModal({ open, onOpenChange, onSave }: VariationModalProps) {
  const [requestDate, setRequestDate] = useState<Date>();
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [linkedPhase, setLinkedPhase] = useState("");
  const [timelineImpact, setTimelineImpact] = useState("");
  const [budgetImpact, setBudgetImpact] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSave = () => {
    const data = {
      code,
      title,
      requestDate,
      description,
      estimatedCost: parseFloat(estimatedCost),
      linkedPhase,
      timelineImpact: timelineImpact ? parseInt(timelineImpact) : 0,
      budgetImpact,
      attachments: uploadedFiles,
      approvalStatus: "requested",
    };
    onSave?.(data);
    console.log("Variation saved:", data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Variation</DialogTitle>
          <DialogDescription>
            Submit a project variation or change request
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Variation Code */}
          <div className="space-y-2">
            <Label htmlFor="code">Variation Code *</Label>
            <Input
              id="code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g., VAR-003"
            />
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Variation Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief title of the variation"
            />
          </div>

          {/* Request Date */}
          <div className="space-y-2">
            <Label>Request Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !requestDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {requestDate ? format(requestDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={requestDate}
                  onSelect={setRequestDate}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the variation and reasons"
              rows={5}
            />
          </div>

          {/* Estimated Cost */}
          <div className="space-y-2">
            <Label htmlFor="estimatedCost">Estimated Cost (€) *</Label>
            <Input
              id="estimatedCost"
              type="number"
              value={estimatedCost}
              onChange={(e) => setEstimatedCost(e.target.value)}
              placeholder="0"
            />
          </div>

          {/* Linked Phase */}
          <div className="space-y-2">
            <Label htmlFor="linkedPhase">Linked Phase</Label>
            <Select value={linkedPhase} onValueChange={setLinkedPhase}>
              <SelectTrigger id="linkedPhase">
                <SelectValue placeholder="Select related phase" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excavation">Excavation</SelectItem>
                <SelectItem value="structures">Structures</SelectItem>
                <SelectItem value="masonry">Masonry</SelectItem>
                <SelectItem value="mep">MEP Systems</SelectItem>
                <SelectItem value="finishes">Finishes</SelectItem>
                <SelectItem value="external">External Works</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Timeline Impact */}
          <div className="space-y-2">
            <Label htmlFor="timelineImpact">Impact on Timeline (days)</Label>
            <Input
              id="timelineImpact"
              type="number"
              value={timelineImpact}
              onChange={(e) => setTimelineImpact(e.target.value)}
              placeholder="0 (positive = delay, negative = advance)"
            />
            <p className="text-xs text-muted-foreground">
              Use positive numbers for delays, negative for time savings
            </p>
          </div>

          {/* Budget Impact Checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="budgetImpact"
              checked={budgetImpact}
              onCheckedChange={(checked) => setBudgetImpact(checked as boolean)}
            />
            <label
              htmlFor="budgetImpact"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              This variation impacts the project budget
            </label>
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label htmlFor="attachments">Attachments</Label>
            <Input
              id="attachments"
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.dwg"
              onChange={handleFileChange}
              className="file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            {uploadedFiles.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {uploadedFiles.length} file(s) selected
              </p>
            )}
          </div>

          {/* Approval Workflow Info */}
          <div className="border rounded-lg p-4 bg-muted/30 space-y-2">
            <p className="text-sm font-medium">Approval Workflow</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>1. DL Review → 2. Developer Approval</p>
              <p className="text-xs">Status will be set to "Requested" upon submission</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!code || !title || !requestDate || !description || !estimatedCost}
          >
            Save Variation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
