import { Card } from "@/components/ui/card";

export default function CommercialKPIs() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Commercial & Marketing KPIs</h1>
        <p className="text-muted-foreground mt-2">
          Sales and marketing performance: absorption rate, occupancy, conversion, DOM and customer satisfaction.
        </p>
      </div>

      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          <p>This section will host the detailed UI for Company Economics → Commercial & Marketing KPIs.</p>
          <p className="mt-2">For now this is just a structural placeholder.</p>
        </div>
      </Card>
    </div>
  );
}
