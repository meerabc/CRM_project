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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface SiteReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (data: any) => void;
}

export function SiteReportModal({ open, onOpenChange, onSave }: SiteReportModalProps) {
  const [date, setDate] = useState<Date>();
  const [title, setTitle] = useState("");
  const [participants, setParticipants] = useState("");
  const [agenda, setAgenda] = useState("");
  const [decisions, setDecisions] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSave = (status: "draft" | "final") => {
    const data = {
      title,
      date,
      participants: participants.split(",").map((p) => p.trim()),
      agenda,
      decisions,
      attachments: uploadedFiles,
      status,
    };
    onSave?.(data);
    console.log("Site report saved:", data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Site Report</DialogTitle>
          <DialogDescription>
            Create an official site meeting report or minutes
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Report Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Report Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Weekly Coordination Meeting"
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

          {/* Participants */}
          <div className="space-y-2">
            <Label htmlFor="participants">Participants *</Label>
            <Input
              id="participants"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="e.g., DL, Impresa, CSE, Progettista (comma-separated)"
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple participants with commas
            </p>
          </div>

          {/* Agenda */}
          <div className="space-y-2">
            <Label htmlFor="agenda">Agenda</Label>
            <Textarea
              id="agenda"
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              placeholder="Meeting agenda and topics to discuss"
              rows={3}
            />
          </div>

          {/* Decisions Taken */}
          <div className="space-y-2">
            <Label htmlFor="decisions">Decisions Taken *</Label>
            <Textarea
              id="decisions"
              value={decisions}
              onChange={(e) => setDecisions(e.target.value)}
              placeholder="Summary of decisions made during the meeting"
              rows={5}
            />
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

          {/* Digital Signature Placeholder */}
          <div className="space-y-2">
            <Label>Digital Signature</Label>
            <div className="border border-dashed rounded-lg p-4 text-center text-sm text-muted-foreground">
              Signature functionality coming soon
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleSave("draft")}
            disabled={!title || !date || !participants || !decisions}
          >
            Save Draft
          </Button>
          <Button
            onClick={() => handleSave("final")}
            disabled={!title || !date || !participants || !decisions}
          >
            Save Final
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
