import { useState, useEffect } from "react";
import { X, Calendar, Percent, FileText, Link2 } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface SubPhase {
  id: string;
  name: string;
  plannedStart: string;
  plannedEnd: string;
  progress: number;
  status: "on-time" | "at-risk" | "delayed";
  linkedItems?: string[];
}

interface Phase {
  id: string;
  name: string;
  plannedStart: string;
  plannedEnd: string;
  progress: number;
  status: "on-time" | "at-risk" | "delayed";
  subPhases: SubPhase[];
}

interface PhaseEditorDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "phase" | "subphase";
  phase: Phase | null;
  subPhase?: SubPhase | null;
}

export function PhaseEditorDrawer({ open, onOpenChange, mode, phase, subPhase }: PhaseEditorDrawerProps) {
  const [formData, setFormData] = useState({
    name: "",
    plannedStart: "",
    plannedEnd: "",
    actualStart: "",
    actualEnd: "",
    progress: 0,
    notes: "",
    linkedItems: "",
  });

  useEffect(() => {
    if (mode === "phase" && phase) {
      setFormData({
        name: phase.name,
        plannedStart: phase.plannedStart,
        plannedEnd: phase.plannedEnd,
        actualStart: "",
        actualEnd: "",
        progress: phase.progress,
        notes: "",
        linkedItems: "",
      });
    } else if (mode === "subphase" && subPhase) {
      setFormData({
        name: subPhase.name,
        plannedStart: subPhase.plannedStart,
        plannedEnd: subPhase.plannedEnd,
        actualStart: "",
        actualEnd: "",
        progress: subPhase.progress,
        notes: "",
        linkedItems: subPhase.linkedItems?.join(", ") || "",
      });
    } else if (mode === "subphase" && !subPhase && phase) {
      // New sub-phase
      setFormData({
        name: "",
        plannedStart: phase.plannedEnd,
        plannedEnd: phase.plannedEnd,
        actualStart: "",
        actualEnd: "",
        progress: 0,
        notes: "",
        linkedItems: "",
      });
    }
  }, [mode, phase, subPhase]);

  const handleSave = () => {
    if (!formData.name || !formData.plannedStart || !formData.plannedEnd) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (mode === "phase") {
      toast.success(`Phase "${formData.name}" updated successfully`);
    } else {
      if (subPhase) {
        toast.success(`Sub-phase "${formData.name}" updated successfully`);
      } else {
        toast.success(`Sub-phase "${formData.name}" added successfully`);
      }
    }
    onOpenChange(false);
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="border-b">
          <div className="flex items-start justify-between">
            <div>
              <DrawerTitle>
                {mode === "phase" 
                  ? `Edit Phase: ${phase?.name}` 
                  : subPhase 
                    ? `Edit Sub-Phase: ${subPhase.name}`
                    : `Add Sub-Phase to ${phase?.name}`
                }
              </DrawerTitle>
              <DrawerDescription>
                Update progress, dates, and linked items
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon">
                <X className="h-4 w-4" />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {/* Name */}
          {mode === "subphase" && (
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter sub-phase name"
              />
            </div>
          )}

          {/* Progress */}
          <div className="space-y-2">
            <Label htmlFor="progress" className="flex items-center gap-2">
              <Percent className="h-4 w-4" />
              Progress %
            </Label>
            <div className="flex items-center gap-2">
              <Input
                id="progress"
                type="number"
                min="0"
                max="100"
                value={formData.progress}
                onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </div>

          {/* Planned Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="plannedStart" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Planned Start *
              </Label>
              <Input
                id="plannedStart"
                type="date"
                value={formData.plannedStart}
                onChange={(e) => setFormData({ ...formData, plannedStart: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plannedEnd" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Planned End *
              </Label>
              <Input
                id="plannedEnd"
                type="date"
                value={formData.plannedEnd}
                onChange={(e) => setFormData({ ...formData, plannedEnd: e.target.value })}
              />
            </div>
          </div>

          {/* Actual Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="actualStart" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Actual Start
              </Label>
              <Input
                id="actualStart"
                type="date"
                value={formData.actualStart}
                onChange={(e) => setFormData({ ...formData, actualStart: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="actualEnd" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Actual End
              </Label>
              <Input
                id="actualEnd"
                type="date"
                value={formData.actualEnd}
                onChange={(e) => setFormData({ ...formData, actualEnd: e.target.value })}
              />
            </div>
          </div>

          {/* Linked Items */}
          <div className="space-y-2">
            <Label htmlFor="linkedItems" className="flex items-center gap-2">
              <Link2 className="h-4 w-4" />
              Linked Items (ODS / Variants)
            </Label>
            <Input
              id="linkedItems"
              value={formData.linkedItems}
              onChange={(e) => setFormData({ ...formData, linkedItems: e.target.value })}
              placeholder="e.g., ODS-001, VAR-023"
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple items with commas
            </p>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Notes
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add any relevant notes or updates..."
              rows={4}
            />
          </div>
        </div>

        <DrawerFooter className="border-t">
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
