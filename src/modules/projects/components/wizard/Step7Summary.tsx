import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WizardData } from "../../pages/ProjectWizardPage";
import {
  Building2,
  Users,
  DollarSign,
  Hammer,
  Home,
  Settings,
  CheckCircle2,
} from "lucide-react";

interface Step7Props {
  data: WizardData;
}

export default function Step7Summary({ data }: Step7Props) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center">
          <CheckCircle2 className="h-12 w-12 text-secondary mb-4" />
        </div>
        <h2 className="text-2xl font-display font-medium">Review Your Construction Project</h2>
        <p className="text-muted-foreground">
          Verify all information before creating the project
        </p>
      </div>

      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building2 className="h-5 w-5 text-secondary" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Project Name:</span>
              <p className="font-medium">{data.projectName || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Address:</span>
              <p className="font-medium">{data.address || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Type:</span>
              <p className="font-medium capitalize">{data.projectType.replace("-", " ")}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Total Units:</span>
              <p className="font-medium">{data.totalUnits}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Start Date:</span>
              <p className="font-medium">{data.startDate || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">End Date:</span>
              <p className="font-medium">{data.endDate || "—"}</p>
            </div>
          </div>
          <div className="pt-3 border-t">
            <Badge variant={data.visibleToSales ? "default" : "secondary"}>
              {data.visibleToSales ? "Visible to Sales Team" : "Not Visible to Sales"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stakeholders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-secondary" />
            Stakeholders & Roles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Developer:</span>
              <p className="font-medium">{data.developer || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">General Contractor:</span>
              <p className="font-medium">{data.generalContractor || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Project Manager:</span>
              <p className="font-medium">{data.projectManager || "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Agency:</span>
              <p className="font-medium">{data.realEstateAgency || "—"}</p>
            </div>
          </div>
          {data.assignedAgents.length > 0 && (
            <div className="pt-3 border-t">
              <span className="text-sm text-muted-foreground">Assigned Agents:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.assignedAgents.map((agent) => (
                  <Badge key={agent} variant="secondary">
                    {agent}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Economics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <DollarSign className="h-5 w-5 text-secondary" />
            Economics Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Total Budget:</span>
              <p className="font-medium">€{data.totalBudget.toLocaleString()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Margin Target:</span>
              <p className="font-medium">{data.marginTarget}%</p>
            </div>
            <div>
              <span className="text-muted-foreground">Financing:</span>
              <p className="font-medium capitalize">{data.financingType}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Cost Categories:</span>
              <p className="font-medium">{data.costBreakdown.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Work Phases */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Hammer className="h-5 w-5 text-secondary" />
            Work Phases Structure
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {data.workPhases.map((phase) => (
              <div key={phase.name} className="flex items-center justify-between text-sm">
                <span className="font-medium">{phase.name}</span>
                <Badge variant="secondary">{phase.subPhases.length} sub-phases</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sales Config */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Home className="h-5 w-5 text-secondary" />
            Sales Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Renders:</span>
              <p className="font-medium">{data.renders.length}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Virtual Tours:</span>
              <p className="font-medium">{data.virtualTours.length}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Brochures:</span>
              <p className="font-medium">{data.brochures.length}</p>
            </div>
          </div>
          <div className="pt-3 border-t">
            <span className="text-sm text-muted-foreground">Units Configured:</span>
            <p className="font-medium text-lg">{data.units.length}</p>
          </div>
        </CardContent>
      </Card>

      {/* Operational Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Settings className="h-5 w-5 text-secondary" />
            Operational Rules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Visit Registration:</span>
              <Badge variant={data.mandatoryVisitRegistration ? "default" : "secondary"}>
                {data.mandatoryVisitRegistration ? "Mandatory" : "Optional"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Safety Checklist:</span>
              <Badge variant="secondary">{data.safetyChecklist.length} items</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Active Alerts:</span>
              <Badge variant="secondary">
                {Object.values(data.automaticAlerts).filter(Boolean).length}/3
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
