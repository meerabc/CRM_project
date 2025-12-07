import { useState } from "react";
import { UnitCreateInput } from "@/types/project";
import { UnitAssets } from "@/types/unit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash, Upload, Link2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import UnitAssetsModal from "./UnitAssetsModal";

interface UnitsGridEditorProps {
  units: UnitCreateInput[];
  onChange: (units: UnitCreateInput[]) => void;
  capitolati?: Array<{ id: string; name: string }>;
  defaultCapitolatoId?: string;
}

export default function UnitsGridEditor({
  units,
  onChange,
  capitolati = [],
  defaultCapitolatoId,
}: UnitsGridEditorProps) {
  const [csvFile, setCSVFile] = useState<File | null>(null);
  const [assetsModalOpen, setAssetsModalOpen] = useState(false);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState<number | null>(null);

  const handleAddUnit = () => {
    const newUnit: UnitCreateInput = {
      code: "",
      floor: 1,
      surface: 0,
      basePrice: 0,
      capitolatoId: defaultCapitolatoId,
      chosenOptions: [],
    };
    onChange([...units, newUnit]);
  };

  const handleRemoveUnit = (index: number) => {
    const updated = units.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleUnitChange = (index: number, field: keyof UnitCreateInput, value: any) => {
    const updated = units.map((unit, i) => {
      if (i === index) {
        return { ...unit, [field]: value };
      }
      return unit;
    });
    onChange(updated);
  };

  const openAssetsModal = (index: number) => {
    setSelectedUnitIndex(index);
    setAssetsModalOpen(true);
  };

  const handleSaveAssets = (assets: UnitAssets) => {
    if (selectedUnitIndex !== null) {
      handleUnitChange(selectedUnitIndex, "assets", assets);
    }
  };

  const hasAssets = (unit: UnitCreateInput): boolean => {
    return !!(
      unit.assets?.floorplanUrl ||
      unit.assets?.configuratorUrl ||
      unit.assets?.virtualTourUrl ||
      unit.assets?.interactivePlanUrl
    );
  };

  const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split("\n").filter(line => line.trim());
      
      if (lines.length < 2) {
        toast({
          title: "Invalid CSV",
          description: "CSV must have header and at least one data row",
          variant: "destructive",
        });
        return;
      }

      // Parse header
      const headers = lines[0].split(",").map(h => h.trim().toLowerCase());
      
      // Parse data rows
      const parsedUnits: UnitCreateInput[] = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(",").map(v => v.trim());
        const unit: UnitCreateInput = {
          code: values[headers.indexOf("code")] || "",
          floor: parseInt(values[headers.indexOf("floor")] || "1"),
          surface: parseFloat(values[headers.indexOf("surface")] || "0"),
          basePrice: parseFloat(values[headers.indexOf("baseprice")] || "0"),
          capitolatoId: defaultCapitolatoId,
          chosenOptions: [],
        };
        parsedUnits.push(unit);
      }

      onChange([...units, ...parsedUnits]);
      toast({
        title: "Success",
        description: `Imported ${parsedUnits.length} units from CSV`,
      });
      setCSVFile(null);
    };

    reader.readAsText(file);
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row sm:justify-between sm:items-center">
        <h3 className="text-lg font-semibold">Units Pricing & Metadata</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <label htmlFor="csv-upload">
            <Button type="button" variant="outline" size="sm" className="w-full sm:w-auto" asChild>
              <span className="cursor-pointer">
                <Upload className="h-4 w-4 mr-2" />
                Import CSV
              </span>
            </Button>
          </label>
          <input
            id="csv-upload"
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleCSVUpload}
          />
          <Button type="button" onClick={handleAddUnit} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Unit
          </Button>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Configure base pricing and metadata for each unit. Client configurations will be selected later.
      </div>

      <div className="border rounded-lg overflow-auto max-h-96">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="p-2 text-left font-medium">Code</th>
              <th className="p-2 text-left font-medium">Floor</th>
              <th className="p-2 text-left font-medium">Surface (m²)</th>
              <th className="p-2 text-left font-medium">Base Price (€)</th>
              <th className="p-2 text-left font-medium">Capitolato</th>
              <th className="p-2 text-left font-medium">Assets</th>
              <th className="p-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {units.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-center text-muted-foreground">
                  No units added yet. Click "Add Unit" or "Import CSV" to get started.
                </td>
              </tr>
            ) : (
              units.map((unit, index) => (
                <tr key={index} className="border-t">
                  <td className="p-2">
                    <Input
                      value={unit.code}
                      onChange={(e) => handleUnitChange(index, "code", e.target.value)}
                      placeholder="A1"
                      className="h-8"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={unit.floor}
                      onChange={(e) => handleUnitChange(index, "floor", parseInt(e.target.value) || 0)}
                      className="h-8 w-20"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={unit.surface}
                      onChange={(e) => handleUnitChange(index, "surface", parseFloat(e.target.value) || 0)}
                      className="h-8 w-24"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={unit.basePrice}
                      onChange={(e) => handleUnitChange(index, "basePrice", parseFloat(e.target.value) || 0)}
                      className="h-8"
                    />
                  </td>
                  <td className="p-2">
                    <Select
                      value={unit.capitolatoId || "default"}
                      onValueChange={(value) => handleUnitChange(index, "capitolatoId", value === "default" ? defaultCapitolatoId : value)}
                    >
                      <SelectTrigger className="h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Inherit Default</SelectItem>
                        {capitolati.map((cap) => (
                          <SelectItem key={cap.id} value={cap.id}>
                            {cap.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => openAssetsModal(index)}
                        className="h-8 w-8"
                        title="Add unit assets (floorplan, tour, configurator)"
                      >
                        <Link2 className="h-4 w-4" />
                      </Button>
                      {hasAssets(unit) && (
                        <Badge variant="secondary" className="text-xs px-1 py-0">
                          Linked
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="p-2 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveUnit(index)}
                      className="h-8 w-8"
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedUnitIndex !== null && (
        <UnitAssetsModal
          open={assetsModalOpen}
          onClose={() => {
            setAssetsModalOpen(false);
            setSelectedUnitIndex(null);
          }}
          onSave={handleSaveAssets}
          initialAssets={units[selectedUnitIndex]?.assets}
          unitCode={units[selectedUnitIndex]?.code || ""}
        />
      )}
    </Card>
  );
}
