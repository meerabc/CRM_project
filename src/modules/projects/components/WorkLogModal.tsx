import { useState } from "react";
import { Upload, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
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

interface WorkLogModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (data: any) => void;
}

export function WorkLogModal({ open, onOpenChange, onSave }: WorkLogModalProps) {
  const [date, setDate] = useState<Date>();
  const [weather, setWeather] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [linkedPhase, setLinkedPhase] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSave = () => {
    const data = {
      date,
      weather,
      notes,
      linkedPhase,
      photos: uploadedFiles,
    };
    onSave?.(data);
    console.log("Work log saved:", data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Work Log Entry</DialogTitle>
          <DialogDescription>
            Record daily construction activities and observations
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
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

          {/* Weather */}
          <div className="space-y-2">
            <Label htmlFor="weather">Weather *</Label>
            <Select value={weather} onValueChange={setWeather}>
              <SelectTrigger id="weather">
                <SelectValue placeholder="Select weather conditions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sunny">☀️ Sunny</SelectItem>
                <SelectItem value="cloudy">☁️ Cloudy</SelectItem>
                <SelectItem value="rain">🌧️ Rain</SelectItem>
                <SelectItem value="storms">⛈️ Storms</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes / Summary *</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the day's activities, progress, issues, etc."
              rows={6}
            />
          </div>

          {/* Linked Phase (optional) */}
          <div className="space-y-2">
            <Label htmlFor="linkedPhase">Linked Phase (Optional)</Label>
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

          {/* Photo Upload */}
          <div className="space-y-2">
            <Label htmlFor="photos">Upload Photos</Label>
            <Input
              id="photos"
              type="file"
              multiple
              accept="image/*"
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
          <Button onClick={handleSave} disabled={!date || !weather || !notes}>
            Save Work Log
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
