import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { WizardData } from "../../pages/ProjectWizardPage";
import { Image, Video, FileText, Home, Upload, Plus, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

interface Step5Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export default function Step5SalesConfig({ data, onChange }: Step5Props) {
  const handleFileUpload = (type: "render" | "tour" | "brochure") => {
    // Mock upload
    const mockUrl = `https://storage.example.com/${type}-${Date.now()}.${
      type === "brochure" ? "pdf" : "jpg"
    }`;

    if (type === "render") {
      onChange({ renders: [...data.renders, mockUrl] });
    } else if (type === "tour") {
      onChange({ virtualTours: [...data.virtualTours, mockUrl] });
    } else {
      onChange({ brochures: [...data.brochures, mockUrl] });
    }

    toast({
      title: "File uploaded",
      description: `${type} added successfully (mock)`,
    });
  };

  const removeFile = (type: "render" | "tour" | "brochure", index: number) => {
    if (type === "render") {
      onChange({ renders: data.renders.filter((_, i) => i !== index) });
    } else if (type === "tour") {
      onChange({ virtualTours: data.virtualTours.filter((_, i) => i !== index) });
    } else {
      onChange({ brochures: data.brochures.filter((_, i) => i !== index) });
    }
  };

  const addUnit = () => {
    onChange({
      units: [
        ...data.units,
        { code: "", floor: 0, surface: 0, price: 0, status: "available" },
      ],
    });
  };

  const updateUnit = (
    index: number,
    field: "code" | "floor" | "surface" | "price" | "status",
    value: string | number
  ) => {
    const updated = [...data.units];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ units: updated });
  };

  const removeUnit = (index: number) => {
    onChange({ units: data.units.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <Home className="h-6 w-6 text-secondary" />
          Sales Configuration
        </h2>
        <p className="text-muted-foreground">
          Marketing materials and unit inventory
        </p>
      </div>

      <Tabs defaultValue="media" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="media">Visual Media</TabsTrigger>
          <TabsTrigger value="units">Units Setup</TabsTrigger>
        </TabsList>

        <TabsContent value="media" className="space-y-6 mt-6">
          {/* Renders */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                Project Renders
              </Label>
              <Button
                onClick={() => handleFileUpload("render")}
                variant="outline"
                size="sm"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Render
              </Button>
            </div>
            {data.renders.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {data.renders.map((render, index) => (
                  <div
                    key={index}
                    className="relative group border border-border rounded-lg overflow-hidden aspect-video bg-muted"
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                      Render {index + 1}
                    </div>
                    <button
                      onClick={() => removeFile("render", index)}
                      className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No renders uploaded yet</p>
            )}
          </div>

          {/* Virtual Tours */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                Virtual Tours
              </Label>
              <Button
                onClick={() => handleFileUpload("tour")}
                variant="outline"
                size="sm"
              >
                <Upload className="h-4 w-4 mr-2" />
                Add Virtual Tour
              </Button>
            </div>
            {data.virtualTours.length > 0 ? (
              <div className="space-y-2">
                {data.virtualTours.map((tour, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border border-border rounded-lg bg-card"
                  >
                    <span className="text-sm">Virtual Tour {index + 1}</span>
                    <Button
                      onClick={() => removeFile("tour", index)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No virtual tours added yet</p>
            )}
          </div>

          {/* Brochures */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                PDF Brochures
              </Label>
              <Button
                onClick={() => handleFileUpload("brochure")}
                variant="outline"
                size="sm"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Brochure
              </Button>
            </div>
            {data.brochures.length > 0 ? (
              <div className="space-y-2">
                {data.brochures.map((brochure, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border border-border rounded-lg bg-card"
                  >
                    <span className="text-sm">Brochure {index + 1}</span>
                    <Button
                      onClick={() => removeFile("brochure", index)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No brochures uploaded yet</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="units" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Add units manually or import from Excel
            </p>
            <Button onClick={addUnit} variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Unit
            </Button>
          </div>

          {data.units.length === 0 ? (
            <div className="p-8 border border-dashed border-border rounded-lg text-center">
              <p className="text-muted-foreground mb-4">No units added yet</p>
              <Button onClick={addUnit} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add First Unit
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {data.units.map((unit, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 border border-border rounded-lg bg-card"
                >
                  <div className="md:col-span-2">
                    <Label className="text-xs text-muted-foreground mb-1">Code</Label>
                    <Input
                      value={unit.code}
                      onChange={(e) => updateUnit(index, "code", e.target.value)}
                      placeholder="A101"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-muted-foreground mb-1">Floor</Label>
                    <Input
                      type="number"
                      value={unit.floor || ""}
                      onChange={(e) => updateUnit(index, "floor", parseInt(e.target.value) || 0)}
                      placeholder="1"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-muted-foreground mb-1">Surface (m²)</Label>
                    <Input
                      type="number"
                      value={unit.surface || ""}
                      onChange={(e) => updateUnit(index, "surface", parseFloat(e.target.value) || 0)}
                      placeholder="85"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Label className="text-xs text-muted-foreground mb-1">Price (€)</Label>
                    <Input
                      type="number"
                      value={unit.price || ""}
                      onChange={(e) => updateUnit(index, "price", parseFloat(e.target.value) || 0)}
                      placeholder="250000"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-xs text-muted-foreground mb-1">Status</Label>
                    <Select
                      value={unit.status}
                      onValueChange={(value) => updateUnit(index, "status", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="reserved">Reserved</SelectItem>
                        <SelectItem value="sold">Sold</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-1 flex items-end">
                    <Button
                      onClick={() => removeUnit(index)}
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
