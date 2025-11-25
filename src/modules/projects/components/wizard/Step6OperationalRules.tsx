import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { WizardData } from "../../pages/ProjectWizardPage";
import { Settings, Bell, Shield, Lock } from "lucide-react";

interface Step6Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

const SAFETY_CHECKLIST_ITEMS = [
  "Construction Site Safety Plan",
  "Emergency Evacuation Plan",
  "Fire Safety Documentation",
  "Equipment Certification",
  "Worker Training Records",
  "Environmental Impact Assessment",
];

const PERMISSION_ROLES = [
  "Project Manager",
  "Site Supervisor",
  "Safety Coordinator",
  "Real Estate Agents",
  "Financial Controller",
  "External Auditor",
];

export default function Step6OperationalRules({ data, onChange }: Step6Props) {
  const toggleSafetyItem = (item: string) => {
    const current = data.safetyChecklist || [];
    const updated = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    onChange({ safetyChecklist: updated });
  };

  const togglePermission = (category: "technical" | "economic" | "sales", role: string) => {
    const current = data.permissions[category];
    const updated = current.includes(role)
      ? current.filter((r) => r !== role)
      : [...current, role];
    onChange({
      permissions: {
        ...data.permissions,
        [category]: updated,
      },
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <Settings className="h-6 w-6 text-secondary" />
          Operational Rules
        </h2>
        <p className="text-muted-foreground">
          Configure policies, alerts, and access permissions
        </p>
      </div>

      {/* Visit Registration */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Agent Site Visits</h3>
        <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30">
          <div className="space-y-1">
            <Label htmlFor="visitRegistration" className="text-base font-medium">
              Mandatory Site Visit Registration
            </Label>
            <p className="text-sm text-muted-foreground">
              Require agents to register all construction site visits for safety and tracking
            </p>
          </div>
          <Switch
            id="visitRegistration"
            checked={data.mandatoryVisitRegistration}
            onCheckedChange={(checked) => onChange({ mandatoryVisitRegistration: checked })}
          />
        </div>
      </div>

      {/* Safety Checklist */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Shield className="h-5 w-5 text-secondary" />
          Safety & Compliance Documents
        </h3>
        <div className="space-y-3">
          {SAFETY_CHECKLIST_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/30"
            >
              <Checkbox
                id={item}
                checked={(data.safetyChecklist || []).includes(item)}
                onCheckedChange={() => toggleSafetyItem(item)}
              />
              <Label htmlFor={item} className="flex-1 cursor-pointer font-normal">
                {item}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Automatic Alerts */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Bell className="h-5 w-5 text-secondary" />
          Automatic Alerts
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30">
            <div>
              <Label htmlFor="alertDelays" className="font-medium">
                Delay Alerts
              </Label>
              <p className="text-sm text-muted-foreground">
                Notify stakeholders when tasks or milestones are delayed
              </p>
            </div>
            <Switch
              id="alertDelays"
              checked={data.automaticAlerts.delays}
              onCheckedChange={(checked) =>
                onChange({
                  automaticAlerts: { ...data.automaticAlerts, delays: checked },
                })
              }
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30">
            <div>
              <Label htmlFor="alertOverbudget" className="font-medium">
                Budget Overrun Alerts
              </Label>
              <p className="text-sm text-muted-foreground">
                Alert when expenses exceed planned budget thresholds
              </p>
            </div>
            <Switch
              id="alertOverbudget"
              checked={data.automaticAlerts.overbudget}
              onCheckedChange={(checked) =>
                onChange({
                  automaticAlerts: { ...data.automaticAlerts, overbudget: checked },
                })
              }
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30">
            <div>
              <Label htmlFor="alertExpiredDocs" className="font-medium">
                Expired Document Alerts
              </Label>
              <p className="text-sm text-muted-foreground">
                Notify when safety or compliance documents expire
              </p>
            </div>
            <Switch
              id="alertExpiredDocs"
              checked={data.automaticAlerts.expiredDocs}
              onCheckedChange={(checked) =>
                onChange({
                  automaticAlerts: { ...data.automaticAlerts, expiredDocs: checked },
                })
              }
            />
          </div>
        </div>
      </div>

      {/* Permissions */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Lock className="h-5 w-5 text-secondary" />
          Access Permissions
        </h3>
        <div className="space-y-6">
          {/* Technical Info */}
          <div className="space-y-3">
            <Label className="text-base">Technical Information Access</Label>
            <div className="flex flex-wrap gap-2">
              {PERMISSION_ROLES.map((role) => (
                <Badge
                  key={role}
                  variant={data.permissions.technical.includes(role) ? "default" : "outline"}
                  className="cursor-pointer px-3 py-1.5"
                  onClick={() => togglePermission("technical", role)}
                >
                  {role}
                </Badge>
              ))}
            </div>
          </div>

          {/* Economic Info */}
          <div className="space-y-3">
            <Label className="text-base">Economic Information Access</Label>
            <div className="flex flex-wrap gap-2">
              {PERMISSION_ROLES.map((role) => (
                <Badge
                  key={role}
                  variant={data.permissions.economic.includes(role) ? "default" : "outline"}
                  className="cursor-pointer px-3 py-1.5"
                  onClick={() => togglePermission("economic", role)}
                >
                  {role}
                </Badge>
              ))}
            </div>
          </div>

          {/* Sales Info */}
          <div className="space-y-3">
            <Label className="text-base">Sales Information Access</Label>
            <div className="flex flex-wrap gap-2">
              {PERMISSION_ROLES.map((role) => (
                <Badge
                  key={role}
                  variant={data.permissions.sales.includes(role) ? "default" : "outline"}
                  className="cursor-pointer px-3 py-1.5"
                  onClick={() => togglePermission("sales", role)}
                >
                  {role}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
