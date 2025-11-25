import { useState } from "react";
import { Users, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

type EmailRecipientsStepProps = {
  recipients: string;
  onRecipientsChange: (recipients: string) => void;
};

const audienceOptions = [
  { id: "all", label: "All Leads", count: 1247 },
  { id: "tagged", label: "Tagged Leads", count: 456 },
  { id: "project", label: "Per Project", count: 789 },
  { id: "custom", label: "Custom List", count: 0 },
];

const statusFilters = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "qualified", label: "Qualified" },
  { id: "negotiation", label: "In Negotiation" },
];

const stageFilters = [
  { id: "awareness", label: "Awareness" },
  { id: "consideration", label: "Consideration" },
  { id: "decision", label: "Decision" },
];

export default function EmailRecipientsStep({
  recipients,
  onRecipientsChange,
}: EmailRecipientsStepProps) {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const toggleFilter = (id: string) => {
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Audience Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Choose Audience
          </CardTitle>
          <CardDescription>Select who will receive this email campaign</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={recipients} onValueChange={onRecipientsChange}>
            <div className="space-y-3">
              {audienceOptions.map((option) => (
                <Card
                  key={option.id}
                  className={`p-4 cursor-pointer transition-all ${
                    recipients === option.id
                      ? "ring-2 ring-primary bg-accent/50"
                      : "hover:bg-accent/20"
                  }`}
                  onClick={() => onRecipientsChange(option.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="cursor-pointer font-medium">
                        {option.label}
                      </Label>
                    </div>
                    <Badge variant="secondary">{option.count} contacts</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Filters */}
      {recipients !== "all" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Additional Filters
            </CardTitle>
            <CardDescription>Refine your audience with additional criteria</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Status Filters */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Lead Status</Label>
              <div className="grid grid-cols-2 gap-3">
                {statusFilters.map((filter) => (
                  <div key={filter.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={filter.id}
                      checked={selectedFilters.includes(filter.id)}
                      onCheckedChange={() => toggleFilter(filter.id)}
                    />
                    <Label htmlFor={filter.id} className="cursor-pointer font-normal">
                      {filter.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Pipeline Stage Filters */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Pipeline Stage</Label>
              <div className="grid grid-cols-2 gap-3">
                {stageFilters.map((filter) => (
                  <div key={filter.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={filter.id}
                      checked={selectedFilters.includes(filter.id)}
                      onCheckedChange={() => toggleFilter(filter.id)}
                    />
                    <Label htmlFor={filter.id} className="cursor-pointer font-normal">
                      {filter.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      <Card className="bg-accent/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Estimated Recipients</div>
              <div className="text-3xl font-bold text-foreground mt-1">
                {recipients === "all"
                  ? "1,247"
                  : recipients === "tagged"
                  ? "456"
                  : recipients === "project"
                  ? "789"
                  : "0"}
              </div>
            </div>
            <Users className="h-12 w-12 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
