import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Building2, 
  GitBranch, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Receipt,
  ArrowUp,
  ArrowDown 
} from "lucide-react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

const iconMap: Record<string, LucideIcon> = {
  Building2,
  GitBranch,
  Users,
  TrendingUp,
  DollarSign,
  Receipt,
};

const trendConfig = {
  up: {
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    icon: ArrowUp,
  },
  down: {
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    icon: ArrowDown,
  },
};

export default function KPICard({ title, value, change, trend, icon }: KPICardProps) {
  const IconComponent = iconMap[icon] || Building2;
  const TrendIcon = trendConfig[trend].icon;
  const trendColor = trendConfig[trend].color;
  const trendBgColor = trendConfig[trend].bgColor;

  return (
    <Card className="shadow hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="p-2 rounded-lg bg-primary/10">
          <IconComponent className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="flex items-center gap-1 mt-2">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${trendBgColor}`}>
            <TrendIcon className={`h-3 w-3 ${trendColor}`} />
            <span className={`text-xs font-medium ${trendColor}`}>
              {change}
            </span>
          </div>
          <span className="text-xs text-muted-foreground ml-1">from last month</span>
        </div>
      </CardContent>
    </Card>
  );
}
