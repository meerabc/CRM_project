import { useState } from "react";
import { ProjectCapitolato, CapitolatoMaterial } from "@/types/capitolato";
import { Button } from "@/components/ui/button";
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
import { Card } from "@/components/ui/card";
import { Plus, Trash2, Upload, Save, Star } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { estimateCapitolatoPrice } from "@/services/pricingService";
import { Badge } from "@/components/ui/badge";

interface CapitolatoConfiguratorProps {
  onSave: (capitolato: ProjectCapitolato) => void;
  avgUnitSurface?: number;
  savedSpecifications?: ProjectCapitolato[];
  onSetDefault?: (id: string) => void;
}

const ROOM_OPTIONS = [
  "Living Room",
  "Kitchen",
  "Bathroom",
  "Bedroom",
  "Corridor",
  "Other",
];

export default function CapitolatoConfigurator({
  onSave,
  avgUnitSurface = 80,
  savedSpecifications = [],
  onSetDefault,
}: CapitolatoConfiguratorProps) {
  const [showForm, setShowForm] = useState(false);
  const [capitolato, setCapitolato] = useState<ProjectCapitolato>({
    id: `cap-${Date.now()}`,
    name: "",
    materials: [],
    brochureUrl: "",
    active: true,
    isDefault: false,
  });
  const [uploadingImage, setUploadingImage] = useState<string | null>(null);

  const addMaterial = () => {
    const newMaterial: CapitolatoMaterial = {
      id: `mat-${Date.now()}`,
      name: "",
      room: "Living Room",
      pricePerM2: 0,
      size: "",
      imageUrl: "",
      notes: "",
    };
    setCapitolato({
      ...capitolato,
      materials: [...capitolato.materials, newMaterial],
    });
  };

  const removeMaterial = (id: string) => {
    setCapitolato({
      ...capitolato,
      materials: capitolato.materials.filter((m) => m.id !== id),
    });
  };

  const updateMaterial = (
    id: string,
    field: keyof CapitolatoMaterial,
    value: any
  ) => {
    setCapitolato({
      ...capitolato,
      materials: capitolato.materials.map((m) =>
        m.id === id ? { ...m, [field]: value } : m
      ),
    });
  };

  const handleImageUpload = (materialId: string, file: File) => {
    // Mock file upload - in real app would upload to storage
    const mockUrl = URL.createObjectURL(file);
    updateMaterial(materialId, "imageUrl", mockUrl);
    toast({
      title: "Image uploaded",
      description: "Material image uploaded successfully (mock)",
    });
  };

  const handleSave = () => {
    if (!capitolato.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Specification name is required",
        variant: "destructive",
      });
      return;
    }

    if (capitolato.materials.length === 0) {
      toast({
        title: "Validation Error",
        description: "At least one material is required",
        variant: "destructive",
      });
      return;
    }

    onSave(capitolato);
    toast({
      title: "Success",
      description: "Specification set saved successfully",
    });
    setShowForm(false);
    // Reset form
    setCapitolato({
      id: `cap-${Date.now()}`,
      name: "",
      materials: [],
      brochureUrl: "",
      active: true,
      isDefault: false,
    });
  };

  const handleFileUpload = () => {
    // Mock file upload
    const mockUrl = `https://storage.example.com/brochure-${Date.now()}.pdf`;
    setCapitolato({ ...capitolato, brochureUrl: mockUrl });
    toast({
      title: "Brochure uploaded",
      description: "File uploaded successfully (mock)",
    });
  };

  const estimatedPrice = estimateCapitolatoPrice(avgUnitSurface, capitolato);

  if (!showForm) {
    return (
      <div className="space-y-4">
        {/* Saved Specifications List */}
        {savedSpecifications.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-sm">Saved Specification Sets</h4>
              <Badge variant="secondary">{savedSpecifications.length} set{savedSpecifications.length > 1 ? 's' : ''}</Badge>
            </div>
            <div className="space-y-2">
              {savedSpecifications.map((spec) => (
                <Card key={spec.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{spec.name}</p>
                        {spec.isDefault && (
                          <Badge variant="default" className="text-xs">
                            <Star className="h-3 w-3 mr-1" />
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {spec.materials.length} material{spec.materials.length > 1 ? 's' : ''} configured
                      </p>
                    </div>
                    {!spec.isDefault && onSetDefault && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSetDefault(spec.id)}
                        className="text-xs"
                      >
                        <Star className="h-3 w-3 mr-1" />
                        Set as Default
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        <Button onClick={() => setShowForm(true)} variant="default">
          <Plus className="h-4 w-4 mr-2" />
          {savedSpecifications.length > 0 ? 'Add Another Specification Set' : 'Add Specification Set'}
        </Button>
        <p className="text-sm text-muted-foreground">
          Configure materials and finishes for this project. You can create multiple specification sets (e.g., Standard, Premium, Luxury).
        </p>
      </div>
    );
  }

  return (
    <Card className="p-6 space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Capitolato Name *</Label>
          <Input
            placeholder="e.g., Standard Package, Luxury Package"
            value={capitolato.name}
            onChange={(e) =>
              setCapitolato({ ...capitolato, name: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <Label>Capitolato Brochure (PDF)</Label>
          <div className="flex gap-2 flex-col sm:flex-row">
            <Input
              placeholder="Upload file or paste URL"
              value={capitolato.brochureUrl || ""}
              onChange={(e) =>
                setCapitolato({ ...capitolato, brochureUrl: e.target.value })
              }
            />
            <Button type="button" variant="outline" onClick={handleFileUpload} className='self-end sm:self-auto'>
              <Upload className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="pt-4">
          <div className="flex flex-col-reverse sm:flex-row items-start gap-2 sm:gap-0 justify-between sm:items-center mb-4">
            <h3 className="font-semibold">Materials</h3>
            <Button type="button" size="sm" onClick={addMaterial} className='self-end sm:self-auto'>
              <Plus className="h-4 w-4 mr-2" />
              Add Material
            </Button>
          </div>

          {capitolato.materials.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No materials added yet. Click "Add Material" to start.
            </p>
          ) : (
            <div className="space-y-4">
              {capitolato.materials.map((material) => (
                <Card key={material.id} className="p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-sm">Material Entry</h4>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMaterial(material.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Material Name</Label>
                      <Input
                        placeholder="e.g., Oak Parquet"
                        value={material.name}
                        onChange={(e) =>
                          updateMaterial(material.id, "name", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Room / Area</Label>
                      <Select
                        value={material.room}
                        onValueChange={(value) =>
                          updateMaterial(material.id, "room", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ROOM_OPTIONS.map((room) => (
                            <SelectItem key={room} value={room}>
                              {room}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Size (L × H cm)</Label>
                      <Input
                        placeholder="e.g., 200x100"
                        value={material.size || ""}
                        onChange={(e) =>
                          updateMaterial(material.id, "size", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Price per m² (€)</Label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={material.pricePerM2}
                        onChange={(e) =>
                          updateMaterial(
                            material.id,
                            "pricePerM2",
                            parseFloat(e.target.value) || 0
                          )
                        }
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Material Image</Label>
                      <Input
                        placeholder="Upload or paste URL"
                        value={material.imageUrl || ""}
                        onChange={(e) =>
                          updateMaterial(material.id, "imageUrl", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Notes</Label>
                      <Textarea
                        placeholder="Optional notes..."
                        value={material.notes || ""}
                        onChange={(e) =>
                          updateMaterial(material.id, "notes", e.target.value)
                        }
                        rows={2}
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {capitolato.materials.length > 0 && (
          <div className="bg-highlight-bg p-4 rounded-lg">
            <p className="text-sm font-medium">
              Estimated upgrade cost (based on avg. {avgUnitSurface}m² unit):
            </p>
            <p className="text-2xl font-serif font-semibold text-secondary">
              € {estimatedPrice.toLocaleString()}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-end gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </Button>
          <Button type="button" onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Capitolato
          </Button>
        </div>
      </div>
    </Card>
  );
}
