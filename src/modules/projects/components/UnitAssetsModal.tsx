import { useState } from "react";
import { UnitAssets } from "@/types/unit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Upload, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface UnitAssetsModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (assets: UnitAssets) => void;
  initialAssets?: UnitAssets;
  unitCode: string;
}

export default function UnitAssetsModal({
  open,
  onClose,
  onSave,
  initialAssets,
  unitCode,
}: UnitAssetsModalProps) {
  const [assets, setAssets] = useState<UnitAssets>(
    initialAssets || {
      floorplanUrl: "",
      configuratorUrl: "",
      virtualTourUrl: "",
      interactivePlanUrl: "",
    }
  );

  const handleSave = () => {
    // Validate URLs
    const urlFields = [
      { key: "configuratorUrl", label: "Configurator" },
      { key: "virtualTourUrl", label: "Virtual Tour" },
      { key: "interactivePlanUrl", label: "Interactive Plan" },
    ] as const;

    for (const field of urlFields) {
      const value = assets[field.key];
      if (value && value.trim() && !isValidUrl(value)) {
        toast({
          title: "Invalid URL",
          description: `${field.label} URL is not valid`,
          variant: "destructive",
        });
        return;
      }
    }

    onSave(assets);
    toast({
      title: "Assets saved",
      description: `Assets for unit ${unitCode} have been saved`,
    });
    onClose();
  };

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleFileUpload = (field: keyof UnitAssets) => {
    // Mock file upload - in real app, this would upload to storage
    const mockUrl = `https://storage.example.com/${field}-${Date.now()}.pdf`;
    setAssets({ ...assets, [field]: mockUrl });
    toast({
      title: "File uploaded",
      description: "File uploaded successfully (mock)",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display">Unit Assets - {unitCode}</DialogTitle>
          <DialogDescription>
            Add floorplans, configurators, virtual tours, and interactive plans
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Floorplan Upload */}
          <div className="space-y-2">
            <Label>Floorplan (Image or PDF)</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Upload file or paste URL"
                value={assets.floorplanUrl || ""}
                onChange={(e) =>
                  setAssets({ ...assets, floorplanUrl: e.target.value })
                }
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => handleFileUpload("floorplanUrl")}
              >
                <Upload className="h-4 w-4" />
              </Button>
            </div>
            {assets.floorplanUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(assets.floorplanUrl, "_blank")}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Preview
              </Button>
            )}
          </div>

          {/* Configurator Link */}
          <div className="space-y-2">
            <Label>Configurator Link</Label>
            <Input
              placeholder="https://configurator.example.com/unit-a1"
              value={assets.configuratorUrl || ""}
              onChange={(e) =>
                setAssets({ ...assets, configuratorUrl: e.target.value })
              }
            />
            {assets.configuratorUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(assets.configuratorUrl, "_blank")}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Preview
              </Button>
            )}
          </div>

          {/* Virtual Tour Link */}
          <div className="space-y-2">
            <Label>Virtual Tour Link</Label>
            <Input
              placeholder="https://tour.example.com/unit-a1"
              value={assets.virtualTourUrl || ""}
              onChange={(e) =>
                setAssets({ ...assets, virtualTourUrl: e.target.value })
              }
            />
            {assets.virtualTourUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(assets.virtualTourUrl, "_blank")}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Preview
              </Button>
            )}
          </div>

          {/* Interactive Plan Link */}
          <div className="space-y-2">
            <Label>Interactive Plan Link</Label>
            <Input
              placeholder="https://plan.example.com/unit-a1"
              value={assets.interactivePlanUrl || ""}
              onChange={(e) =>
                setAssets({ ...assets, interactivePlanUrl: e.target.value })
              }
            />
            {assets.interactivePlanUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(assets.interactivePlanUrl, "_blank")}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Preview
              </Button>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Assets</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
