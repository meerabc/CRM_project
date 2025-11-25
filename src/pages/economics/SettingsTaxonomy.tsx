import { Card } from "@/components/ui/card";

export default function SettingsTaxonomy() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings & Taxonomy</h1>
        <p className="text-muted-foreground mt-2">
          Configuration of economic categories, cost centers, segments, fiscal settings and other company-level parameters.
        </p>
      </div>

      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          <p>This section will host the detailed UI for Company Economics → Settings & Taxonomy.</p>
          <p className="mt-2">For now this is just a structural placeholder.</p>
        </div>
      </Card>
    </div>
  );
}
