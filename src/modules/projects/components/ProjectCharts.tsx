import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectPipelineSummary, UnitsStatusSummary } from "@/types/unit";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ProjectChartsProps {
  pipelineSummary: ProjectPipelineSummary;
  unitsStatusSummary: UnitsStatusSummary;
}

export default function ProjectCharts({ pipelineSummary, unitsStatusSummary }: ProjectChartsProps) {
  // Pipeline chart data
  const pipelineData = [
    { name: "Contact", value: pipelineSummary.contact, color: "#8B5CF6" },
    { name: "Visit", value: pipelineSummary.visit, color: "#3B82F6" },
    { name: "Offer", value: pipelineSummary.offer, color: "#10B981" },
    { name: "Contract", value: pipelineSummary.contract, color: "#F59E0B" },
    { name: "Closed", value: pipelineSummary.closed, color: "#EF4444" },
  ].filter(item => item.value > 0);

  // Units status chart data
  const unitsData = [
    { name: "Available", value: unitsStatusSummary.available, color: "#10B981" },
    { name: "Reserved", value: unitsStatusSummary.reserved, color: "#F59E0B" },
    { name: "Sold", value: unitsStatusSummary.sold, color: "#EF4444" },
  ].filter(item => item.value > 0);

  const total = unitsData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      {/* Sales Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Pipeline Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {pipelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `${value} units`}
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              No pipeline data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Units Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Units Summary</CardTitle>
        </CardHeader>
        <CardContent>
          {unitsData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={unitsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    innerRadius={40}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {unitsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `${value} units`}
                    contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Total Units: {total}
              </div>
            </>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              No units data available
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
