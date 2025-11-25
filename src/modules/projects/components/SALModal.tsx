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

interface SALModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (data: any) => void;
}

export function SALModal({ open, onOpenChange, onSave }: SALModalProps) {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [salNumber, setSalNumber] = useState("");
  const [progressPercent, setProgressPercent] = useState("");
  const [amountRequested, setAmountRequested] = useState("");
  const [breakdown, setBreakdown] = useState("");
  const [dlVerification, setDlVerification] = useState<string>("pending");
  const [developerApproval, setDeveloperApproval] = useState<string>("pending");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSave = () => {
    const data = {
      salNumber,
      period: {
        start: startDate,
        end: endDate,
      },
      progressPercent: parseFloat(progressPercent),
      amountRequested: parseFloat(amountRequested),
      breakdown,
      dlVerification,
      developerApproval,
      attachments: uploadedFiles,
      paymentStatus: "pending",
    };
    onSave?.(data);
    console.log("SAL saved:", data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate Progress Statement (SAL)</DialogTitle>
          <DialogDescription>
            Stato Avanzamento Lavori - Work progress billing statement
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* SAL Number */}
          <div className="space-y-2">
            <Label htmlFor="salNumber">SAL Number *</Label>
            <Input
              id="salNumber"
              value={salNumber}
              onChange={(e) => setSalNumber(e.target.value)}
              placeholder="e.g., SAL-003"
            />
          </div>

          {/* Period Covered */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Period Start *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "PPP") : <span>Start date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Period End *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "PPP") : <span>End date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Progress Percentage */}
          <div className="space-y-2">
            <Label htmlFor="progressPercent">Progress % *</Label>
            <Input
              id="progressPercent"
              type="number"
              min="0"
              max="100"
              value={progressPercent}
              onChange={(e) => setProgressPercent(e.target.value)}
              placeholder="0-100"
            />
            <p className="text-xs text-muted-foreground">
              Auto-suggested from Work Planning if available
            </p>
          </div>

          {/* Amount Requested */}
          <div className="space-y-2">
            <Label htmlFor="amountRequested">Amount Requested (€) *</Label>
            <Input
              id="amountRequested"
              type="number"
              value={amountRequested}
              onChange={(e) => setAmountRequested(e.target.value)}
              placeholder="0"
            />
          </div>

          {/* Breakdown */}
          <div className="space-y-2">
            <Label htmlFor="breakdown">Breakdown (Optional)</Label>
            <Textarea
              id="breakdown"
              value={breakdown}
              onChange={(e) => setBreakdown(e.target.value)}
              placeholder="Itemized breakdown of work completed and costs"
              rows={4}
            />
          </div>

          {/* DL Verification */}
          <div className="space-y-2">
            <Label htmlFor="dlVerification">DL Verification</Label>
            <Select value={dlVerification} onValueChange={setDlVerification}>
              <SelectTrigger id="dlVerification">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Developer Approval */}
          <div className="space-y-2">
            <Label htmlFor="developerApproval">Developer Approval</Label>
            <Select value={developerApproval} onValueChange={setDeveloperApproval}>
              <SelectTrigger id="developerApproval">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label htmlFor="attachments">Attachments (PDF, photos, etc.)</Label>
            <Input
              id="attachments"
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xlsx"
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
          <Button
            onClick={handleSave}
            disabled={
              !salNumber ||
              !startDate ||
              !endDate ||
              !progressPercent ||
              !amountRequested
            }
          >
            Save SAL
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
