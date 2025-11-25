import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { RevenueData } from "@/services/dashboardService";

interface RevenueChartProps {
  data: RevenueData[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  // Format data for display
  const formattedData = data.map(item => ({
    ...item,
    revenueDisplay: item.revenue / 1000, // Convert to K for display
    targetDisplay: item.target / 1000,
  }));

  const formatYAxis = (value: number) => `$${value}K`;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-md p-3">
          <p className="text-sm font-semibold text-foreground mb-2">
            {payload[0].payload.month}
          </p>
          <p className="text-sm text-primary">
            Revenue: ${(payload[0].value * 1000).toLocaleString()}
          </p>
          <p className="text-sm text-accent">
            Target: ${(payload[1].value * 1000).toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="shadow">
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>Monthly revenue vs target performance</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={formatYAxis}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ 
                fontSize: '12px',
                paddingTop: '20px'
              }}
            />
            <Bar 
              dataKey="revenueDisplay" 
              name="Revenue"
              fill="hsl(var(--primary))" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="targetDisplay" 
              name="Target"
              fill="hsl(var(--accent))" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
