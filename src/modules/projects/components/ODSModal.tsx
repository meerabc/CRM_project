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

interface ODSModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (data: any) => void;
}

export function ODSModal({ open, onOpenChange, onSave }: ODSModalProps) {
  const [date, setDate] = useState<Date>();
  const [odsNumber, setOdsNumber] = useState("");
  const [description, setDescription] = useState("");
  const [linkedPhase, setLinkedPhase] = useState("");
  const [responsible, setResponsible] = useState("");
  const [status, setStatus] = useState<string>("issued");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSave = () => {
    const data = {
      odsNumber,
      date,
      description,
      linkedPhase,
      responsible,
      status,
      attachments: uploadedFiles,
    };
    onSave?.(data);
    console.log("ODS saved:", data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Service Order (ODS)</DialogTitle>
          <DialogDescription>
            Issue instructions and orders to contractors
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* ODS Number */}
          <div className="space-y-2">
            <Label htmlFor="odsNumber">ODS Number *</Label>
            <Input
              id="odsNumber"
              value={odsNumber}
              onChange={(e) => setOdsNumber(e.target.value)}
              placeholder="e.g., ODS-024-003 (auto-generated or manual)"
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label>Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description / Instruction *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the work order or instruction"
              rows={5}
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

          {/* Responsible Contractor */}
          <div className="space-y-2">
            <Label htmlFor="responsible">Responsible Contractor / Team</Label>
            <Input
              id="responsible"
              value={responsible}
              onChange={(e) => setResponsible(e.target.value)}
              placeholder="e.g., Impresa Edile XYZ"
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="issued">Issued</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label htmlFor="attachments">Attachments</Label>
            <Input
              id="attachments"
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            {uploadedFiles.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {uploadedFiles.length} file(s) selected
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!odsNumber || !date || !description}>
            Save ODS
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
