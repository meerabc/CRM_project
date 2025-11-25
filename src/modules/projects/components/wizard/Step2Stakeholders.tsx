import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WizardData } from "../../pages/ProjectWizardPage";
import { Users, Building, HardHat, Shield, Store, X } from "lucide-react";
import { useState } from "react";

interface Step2Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

const MOCK_AGENCIES = ["Prime Realty", "Urban Homes", "Elite Properties"];
const MOCK_AGENTS = ["Marco Rossi", "Giulia Bianchi", "Francesco Conti", "Sofia Romano"];

export default function Step2Stakeholders({ data, onChange }: Step2Props) {
  const [selectedAgent, setSelectedAgent] = useState("");

  const addAgent = () => {
    if (selectedAgent && !data.assignedAgents.includes(selectedAgent)) {
      onChange({ assignedAgents: [...data.assignedAgents, selectedAgent] });
      setSelectedAgent("");
    }
  };

  const removeAgent = (agent: string) => {
    onChange({ assignedAgents: data.assignedAgents.filter((a) => a !== agent) });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-2 flex items-center gap-2">
          <Users className="h-6 w-6 text-secondary" />
          Stakeholders & Roles
        </h2>
        <p className="text-muted-foreground">
          Define the project team and responsibilities
        </p>
      </div>

      {/* Construction Team */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Building className="h-5 w-5 text-secondary" />
          Construction Team
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="developer">Developer *</Label>
            <Input
              id="developer"
              value={data.developer}
              onChange={(e) => onChange({ developer: e.target.value })}
              placeholder="Developer company name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="generalContractor">General Contractor *</Label>
            <Input
              id="generalContractor"
              value={data.generalContractor}
              onChange={(e) => onChange({ generalContractor: e.target.value })}
              placeholder="Main contractor company"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectManager" className="flex items-center gap-2">
              <HardHat className="h-3 w-3" />
              Project Manager / Site Supervisor (DL) *
            </Label>
            <Input
              id="projectManager"
              value={data.projectManager}
              onChange={(e) => onChange({ projectManager: e.target.value })}
              placeholder="Name of site supervisor"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="safetyCoordinator" className="flex items-center gap-2">
              <Shield className="h-3 w-3" />
              Safety Coordinator
            </Label>
            <Input
              id="safetyCoordinator"
              value={data.safetyCoordinator}
              onChange={(e) => onChange({ safetyCoordinator: e.target.value })}
              placeholder="Optional - safety coordinator name"
            />
          </div>
        </div>
      </div>

      {/* Sales Team */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Store className="h-5 w-5 text-secondary" />
          Sales Team
        </h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="realEstateAgency">Real Estate Agency</Label>
            <Select
              value={data.realEstateAgency}
              onValueChange={(value) => onChange({ realEstateAgency: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select agency" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_AGENCIES.map((agency) => (
                  <SelectItem key={agency} value={agency}>
                    {agency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Assign Agents</Label>
            <div className="flex gap-2">
              <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select agents to assign" />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_AGENTS.filter((agent) => !data.assignedAgents.includes(agent)).map(
                    (agent) => (
                      <SelectItem key={agent} value={agent}>
                        {agent}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              <Button onClick={addAgent} variant="outline" disabled={!selectedAgent}>
                Add Agent
              </Button>
            </div>

            {data.assignedAgents.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3 p-3 border border-border rounded-lg bg-muted/30">
                {data.assignedAgents.map((agent) => (
                  <Badge key={agent} variant="secondary" className="flex items-center gap-1 px-3 py-1">
                    {agent}
                    <button
                      onClick={() => removeAgent(agent)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
