import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { WizardData } from "../../pages/ProjectWizardPage";
import { Building2, MapPin, Calendar, Info } from "lucide-react";

interface Step1Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export default function Step1BasicInfo({ data, onChange }: Step1Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <Building2 className="h-6 w-6 text-secondary" />
          Basic Project Information
        </h2>
        <p className="text-muted-foreground">
          Core details for construction and sales management
        </p>
      </div>

      {/* Project Fundamentals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="projectName">Project Name *</Label>
          <Input
            id="projectName"
            value={data.projectName}
            onChange={(e) => onChange({ projectName: e.target.value })}
            placeholder="e.g., Villa Primavera Residences"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            Address / Location *
          </Label>
          <Input
            id="address"
            value={data.address}
            onChange={(e) => onChange({ address: e.target.value })}
            placeholder="Full project address"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectType">Project Type *</Label>
          <Select
            value={data.projectType}
            onValueChange={(value: "new-build" | "renovation" | "conversion") =>
              onChange({ projectType: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new-build">New Build</SelectItem>
              <SelectItem value="renovation">Renovation</SelectItem>
              <SelectItem value="conversion">Conversion</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalUnits">Total Units *</Label>
          <Input
            id="totalUnits"
            type="number"
            min="0"
            value={data.totalUnits || ""}
            onChange={(e) => onChange({ totalUnits: parseInt(e.target.value) || 0 })}
            placeholder="Number of residential units"
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Calendar className="h-5 w-5 text-secondary" />
          Project Timeline
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="startDate">Start Date *</Label>
            <Input
              id="startDate"
              type="date"
              value={data.startDate}
              onChange={(e) => onChange({ startDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endDate">End Date *</Label>
            <Input
              id="endDate"
              type="date"
              value={data.endDate}
              onChange={(e) => onChange({ endDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectStatus">Project Status *</Label>
            <Select
              value={data.projectStatus}
              onValueChange={(value) => onChange({ projectStatus: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">Design Phase</SelectItem>
                <SelectItem value="permit-request">Permit Request</SelectItem>
                <SelectItem value="under-construction">Under Construction</SelectItem>
                <SelectItem value="occupancy">Occupancy</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Descriptions */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Info className="h-5 w-5 text-secondary" />
          Descriptions
        </h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="description">Technical Description</Label>
            <Textarea
              id="description"
              value={data.description}
              onChange={(e) => onChange({ description: e.target.value })}
              placeholder="Detailed technical project description for internal use"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="commercialDescription">Commercial Description</Label>
            <Textarea
              id="commercialDescription"
              value={data.commercialDescription}
              onChange={(e) => onChange({ commercialDescription: e.target.value })}
              placeholder="Marketing-focused description for sales agents and clients"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Sales Visibility */}
      <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30">
        <div className="space-y-1">
          <Label htmlFor="visibleToSales" className="text-base font-medium">
            Visible to Sales Team
          </Label>
          <p className="text-sm text-muted-foreground">
            Allow real estate agents to view and manage sales for this project
          </p>
        </div>
        <Switch
          id="visibleToSales"
          checked={data.visibleToSales}
          onCheckedChange={(checked) => onChange({ visibleToSales: checked })}
        />
      </div>
    </div>
  );
}
