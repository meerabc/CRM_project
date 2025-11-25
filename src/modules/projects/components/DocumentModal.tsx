import { useState, useEffect } from "react";
import { X, Upload, CheckSquare } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

type DocumentCategory = "permits" | "safety" | "certifications";
type DocumentStatus = "missing" | "uploaded" | "expiring" | "expired";

interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

interface Document {
  id: string;
  type: string;
  name: string;
  issueDate?: string;
  expiryDate?: string;
  status: DocumentStatus;
  responsible?: string;
  system?: string;
  notes?: string;
  checklist?: ChecklistItem[];
  checklistStatus?: "completed" | "incomplete";
}

interface DocumentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: DocumentCategory;
  document?: Document | null;
  onSave: (document: Partial<Document>) => void;
}

const DOCUMENT_TYPES = {
  permits: [
    "Building Permit",
    "CILA",
    "SCIA",
    "Land Registry Update",
    "Notary Document",
    "Other",
  ],
  safety: [
    "PSC - Safety & Coordination Plan",
    "POS - Operational Safety Plan",
    "DVR - Risk Assessment Document",
    "Preliminary Notification",
    "CSE - Safety Coordinator",
    "CSP - Design Safety Coordinator",
    "RSPP - Prevention & Protection Manager",
    "Other",
  ],
  certifications: [
    "Electrical System Certification",
    "Plumbing System Certification",
    "Gas System Certification",
    "HVAC System Certification",
    "Maintenance Book",
    "Technical Manual",
    "Other",
  ],
};

const DEFAULT_CHECKLISTS = {
  permits: [
    { id: "p1", label: "Signed", checked: false },
    { id: "p2", label: "Stamped", checked: false },
    { id: "p3", label: "Protocolled", checked: false },
    { id: "p4", label: "Uploaded to Portal", checked: false },
  ],
  safety: [
    { id: "s1", label: "Approved", checked: false },
    { id: "s2", label: "Signed by Parties", checked: false },
    { id: "s3", label: "Distributed to Site", checked: false },
    { id: "s4", label: "Training Completed", checked: false },
  ],
  certifications: [
    { id: "c1", label: "System Tested", checked: false },
    { id: "c2", label: "Certified by Technician", checked: false },
    { id: "c3", label: "Registered with Authority", checked: false },
    { id: "c4", label: "Manual Provided", checked: false },
  ],
};

export function DocumentModal({
  open,
  onOpenChange,
  category,
  document,
  onSave,
}: DocumentModalProps) {
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    issueDate: "",
    expiryDate: "",
    responsible: "",
    system: "",
    status: "missing" as DocumentStatus,
    notes: "",
  });

  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  useEffect(() => {
    if (document) {
      setFormData({
        type: document.type || "",
        name: document.name || "",
        issueDate: document.issueDate || "",
        expiryDate: document.expiryDate || "",
        responsible: document.responsible || "",
        system: document.system || "",
        status: document.status || "missing",
        notes: document.notes || "",
      });
      setChecklist(document.checklist || DEFAULT_CHECKLISTS[category]);
    } else {
      setFormData({
        type: "",
        name: "",
        issueDate: "",
        expiryDate: "",
        responsible: "",
        system: "",
        status: "missing",
        notes: "",
      });
      setChecklist(DEFAULT_CHECKLISTS[category]);
    }
    setUploadedFile(null);
  }, [document, category, open]);

  const handleChecklistToggle = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
      // Automatically set status to uploaded when file is selected
      setFormData((prev) => ({ ...prev, status: "uploaded" }));
    }
  };

  const handleSave = () => {
    const checklistComplete = checklist.every((item) => item.checked);
    
    onSave({
      ...formData,
      checklist,
      checklistStatus: checklistComplete ? "completed" : "incomplete",
    });
  };

  const getCategoryLabel = () => {
    switch (category) {
      case "permits":
        return "Permit / Act";
      case "safety":
        return "Safety Document / Role";
      case "certifications":
        return "Certification / System";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {document ? "Edit" : "Add"} {getCategoryLabel()}
          </DialogTitle>
          <DialogDescription>
            {document
              ? `Update the ${getCategoryLabel().toLowerCase()} information and checklist`
              : `Add a new ${getCategoryLabel().toLowerCase()} to the project`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Category (read-only) */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Input
              value={category.charAt(0).toUpperCase() + category.slice(1)}
              disabled
              className="bg-muted"
            />
          </div>

          {/* Document Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Document Type *</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Select document type" />
              </SelectTrigger>
              <SelectContent>
                {DOCUMENT_TYPES[category].map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Document Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Document Name / Title</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Building Permit N. 2024/145"
            />
          </div>

          {/* System (for certifications only) */}
          {category === "certifications" && (
            <div className="space-y-2">
              <Label htmlFor="system">Related System</Label>
              <Select value={formData.system} onValueChange={(value) => setFormData({ ...formData, system: value })}>
                <SelectTrigger id="system">
                  <SelectValue placeholder="Select system" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Electrical">Electrical</SelectItem>
                  <SelectItem value="Plumbing">Plumbing</SelectItem>
                  <SelectItem value="Gas">Gas</SelectItem>
                  <SelectItem value="HVAC">HVAC</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="issueDate">Issue Date</Label>
              <Input
                id="issueDate"
                type="date"
                value={formData.issueDate}
                onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiryDate">
                {category === "certifications" ? "Next Maintenance / Expiry" : "Expiry Date"}
              </Label>
              <Input
                id="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              />
            </div>
          </div>

          {/* Responsible Person */}
          <div className="space-y-2">
            <Label htmlFor="responsible">Responsible Person / Role</Label>
            <Input
              id="responsible"
              value={formData.responsible}
              onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
              placeholder="e.g., Arch. Mario Rossi"
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select value={formData.status} onValueChange={(value: DocumentStatus) => setFormData({ ...formData, status: value })}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="missing">Missing</SelectItem>
                <SelectItem value="uploaded">Uploaded</SelectItem>
                <SelectItem value="expiring">Expiring Soon</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor="file">Upload Document (PDF, DOC, etc.)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="file"
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
              {uploadedFile && (
                <Badge variant="default" className="whitespace-nowrap">
                  {uploadedFile.name}
                </Badge>
              )}
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-2">
            <Label>Checklist</Label>
            <div className="border rounded-lg p-4 space-y-3 bg-muted/30">
              {checklist.map((item) => (
                <div key={item.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={item.id}
                    checked={item.checked}
                    onCheckedChange={() => handleChecklistToggle(item.id)}
                  />
                  <label
                    htmlFor={item.id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {item.label}
                  </label>
                </div>
              ))}
              <div className="pt-2 border-t mt-3">
                <p className="text-xs text-muted-foreground">
                  Status:{" "}
                  <Badge
                    variant={checklist.every((i) => i.checked) ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {checklist.every((i) => i.checked) ? "Complete" : "Incomplete"}
                  </Badge>
                </p>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes or comments..."
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!formData.type}>
            {document ? "Update" : "Save"} Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
