import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Monitor, Smartphone, Tablet } from "lucide-react";

const landingPages = [
  {
    name: "Residenza Verde - Main Landing",
    views: 8450,
    submissions: 486,
    conversionRate: "5.8%",
    bounceRate: "42.3%",
    desktop: 58,
    mobile: 35,
    tablet: 7,
    campaigns: ["Spring Launch", "Google Display"],
  },
  {
    name: "Torre Marina - Property Showcase",
    views: 6820,
    submissions: 392,
    conversionRate: "5.7%",
    bounceRate: "38.5%",
    desktop: 62,
    mobile: 32,
    tablet: 6,
    campaigns: ["Meta Ads Campaign", "Retargeting"],
  },
  {
    name: "Vista Lago - Lakefront Living",
    views: 5940,
    submissions: 318,
    conversionRate: "5.4%",
    bounceRate: "45.2%",
    desktop: 55,
    mobile: 38,
    tablet: 7,
    campaigns: ["Google Search", "LinkedIn Ads"],
  },
  {
    name: "Multi-Project Landing",
    views: 4280,
    submissions: 267,
    conversionRate: "6.2%",
    bounceRate: "35.8%",
    desktop: 48,
    mobile: 45,
    tablet: 7,
    campaigns: ["Organic", "Direct Traffic"],
  },
];

export default function LandingPagesTab() {
  return (
    <div className="space-y-6">
      {/* Landing Page Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {landingPages.map((page) => (
          <Card key={page.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span>{page.name}</span>
                <Badge variant={parseFloat(page.conversionRate) > 5.5 ? "default" : "secondary"}>
                  {page.conversionRate} CVR
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Page Views</p>
                  <p className="text-2xl font-bold">{page.views.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Form Submissions</p>
                  <p className="text-2xl font-bold">{page.submissions}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bounce Rate</p>
                  <p className="text-xl font-semibold">{page.bounceRate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  <p className="text-xl font-semibold text-green-600">{page.conversionRate}</p>
                </div>
              </div>

              {/* Device Breakdown */}
              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-3">Device Breakdown</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{page.desktop}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{page.mobile}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tablet className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{page.tablet}%</span>
                  </div>
                </div>
              </div>

              {/* Linked Campaigns */}
              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-2">Linked Campaigns</p>
                <div className="flex flex-wrap gap-2">
                  {page.campaigns.map((campaign) => (
                    <Badge key={campaign} variant="outline" className="text-xs">
                      {campaign}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Heatmap Placeholder */}
              <div className="pt-4 border-t">
                <div className="bg-muted/50 rounded-lg p-8 text-center">
                  <p className="text-sm text-muted-foreground">Heatmap Visualization</p>
                  <p className="text-xs text-muted-foreground mt-1">(UI Placeholder)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
