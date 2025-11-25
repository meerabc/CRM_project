import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Phone, Mail, FileText } from "lucide-react";
import type { Activity } from "@/services/dashboardService";
import { LucideIcon } from "lucide-react";

interface ActivityFeedProps {
  activities: Activity[];
}

const activityIcons: Record<string, LucideIcon> = {
  meeting: Calendar,
  call: Phone,
  email: Mail,
  contract: FileText,
};

const activityColors: Record<string, string> = {
  meeting: 'bg-blue-50 text-blue-600',
  call: 'bg-green-50 text-green-600',
  email: 'bg-purple-50 text-purple-600',
  contract: 'bg-accent/10 text-accent',
};

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="shadow">
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const IconComponent = activityIcons[activity.type] || Calendar;
            const colorClass = activityColors[activity.type] || 'bg-gray-50 text-gray-600';
            
            return (
              <div 
                key={activity.id} 
                className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0 hover:bg-muted/50 -mx-2 px-2 py-2 rounded-lg transition-colors"
              >
                <div className={`h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {activity.client}
                      </p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {activity.action} at <span className="font-medium text-foreground">{activity.project}</span>
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {activity.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
