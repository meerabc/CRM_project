import { useEffect, useState } from "react";
import { dashboardService, type DashboardData } from "@/services/dashboardService";
import KPICard from "@/modules/dashboard/components/KPICard";
import RevenueChart from "@/modules/dashboard/components/RevenueChart";
import ConversionChart from "@/modules/dashboard/components/ConversionChart";
import ActivityFeed from "@/modules/dashboard/components/ActivityFeed";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import RenderRequestModal from "@/components/shared/RenderRequestModal";

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderModalOpen, setRenderModalOpen] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const dashboardData = await dashboardService.getDashboardData();
        setData(dashboardData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96 mt-2" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Failed to load dashboard data</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's an overview of your business.</p>
        </div>
        <div className="self-end sm:self-auto">
          <Button variant="outline" size="sm" onClick={() => setRenderModalOpen(true)}>
            <Sparkles className="h-4 w-4 mr-2" />
            Request Render
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.kpis.map((kpi) => (
          <KPICard
            key={kpi.id}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            icon={kpi.icon}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <RevenueChart data={data.revenueData} />
        <ConversionChart data={data.conversionData} />
      </div>

      {/* Activity Feed */}
      <ActivityFeed activities={data.activities} />

      {/* Render Request Modal */}
      <RenderRequestModal open={renderModalOpen} onOpenChange={setRenderModalOpen} />
    </div>
  );
}
