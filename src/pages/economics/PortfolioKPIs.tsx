import { Card } from "@/components/ui/card";

export default function PortfolioKPIs() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Portfolio & Investment KPIs</h1>
        <p className="text-muted-foreground mt-2">
          High-level financial KPIs such as ROI, IRR, NOI, Cap Rate, GDV and margins per project and portfolio.
        </p>
      </div>

      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          <p>This section will host the detailed UI for Company Economics → Portfolio & Investment KPIs.</p>
          <p className="mt-2">For now this is just a structural placeholder.</p>
        </div>
      </Card>
    </div>
  );
}
