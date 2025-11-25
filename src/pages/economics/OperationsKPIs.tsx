import { Card } from "@/components/ui/card";

export default function OperationsKPIs() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Operations KPIs</h1>
        <p className="text-muted-foreground mt-2">
          Operational performance metrics: construction costs, schedule variance, budget variance, quality and ESG-related indicators.
        </p>
      </div>

      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          <p>This section will host the detailed UI for Company Economics → Operations KPIs.</p>
          <p className="mt-2">For now this is just a structural placeholder.</p>
        </div>
      </Card>
    </div>
  );
}
