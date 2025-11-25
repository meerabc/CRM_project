import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Target, AlertCircle, BarChart3 } from "lucide-react";

export default function FunnelAnalytics() {
  return (
    <div className="border-t bg-background p-4">
      <div className="grid grid-cols-5 gap-4 mb-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Leads Entered</span>
            </div>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground mt-1">+12% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Active Steps</span>
            </div>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground mt-1">Total steps</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Conversion Rate</span>
            </div>
            <div className="text-2xl font-bold">34.2%</div>
            <p className="text-xs text-muted-foreground mt-1">+5.1% vs last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Completed</span>
            </div>
            <div className="text-2xl font-bold">427</div>
            <p className="text-xs text-muted-foreground mt-1">Total conversions</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Drop-off Rate</span>
            </div>
            <div className="text-2xl font-bold">18.5%</div>
            <p className="text-xs text-muted-foreground mt-1">-3.2% improvement</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <BarChart3 className="h-4 w-4" />
        <span>Detailed analytics and charts available in Marketing Analytics</span>
      </div>
    </div>
  );
}
