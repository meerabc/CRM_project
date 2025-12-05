import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, DollarSign, TrendingUp, CheckCircle2, Clock, BarChart3 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import {
  getCommissionSummary,
  getAgentCommissionSummaries,
  getProjectCommissionSummaries,
  listCommissionRecords,
} from '@/services/commissionService';
import { CommissionSummary, AgentCommissionSummary, ProjectCommissionSummary, CommissionRecord } from '@/types/commission';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getCurrentUser } from '@/lib/rbac';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function Commissions() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [summary, setSummary] = useState<CommissionSummary | null>(null);
  const [agentSummaries, setAgentSummaries] = useState<AgentCommissionSummary[]>([]);
  const [projectSummaries, setProjectSummaries] = useState<ProjectCommissionSummary[]>([]);
  const [records, setRecords] = useState<CommissionRecord[]>([]);

  useEffect(() => {
    loadData();
  }, [dateFrom, dateTo]);

  const loadData = async () => {
    const filters = {
      dateFrom: dateFrom?.toISOString().split('T')[0],
      dateTo: dateTo?.toISOString().split('T')[0],
      agentId: currentUser?.role === 'AGENT' ? currentUser.id : undefined,
    };

    const [summaryData, agentData, projectData, recordsData] = await Promise.all([
      getCommissionSummary(filters),
      getAgentCommissionSummaries(filters),
      getProjectCommissionSummaries(filters),
      listCommissionRecords(filters),
    ]);

    setSummary(summaryData);
    setAgentSummaries(agentData);
    setProjectSummaries(projectData);
    setRecords(recordsData);
  };

  const formatCurrency = (amount: number) => `€${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  // Chart data
  const agentChartData = agentSummaries.slice(0, 5).map((a) => ({
    name: a.agentName,
    sales: a.totalSales,
    commission: a.commissionDue,
  }));

  const projectStatusData = projectSummaries.map((p) => ({
    name: p.projectName,
    pending: records.filter((r) => r.projectId === p.projectId && r.status === 'PENDING').reduce((s, r) => s + r.commissionDue, 0),
    approved: records.filter((r) => r.projectId === p.projectId && r.status === 'APPROVED').reduce((s, r) => s + r.commissionDue, 0),
    paid: records.filter((r) => r.projectId === p.projectId && r.status === 'PAID').reduce((s, r) => s + r.commissionDue, 0),
  }));

  const sourceData = Array.from(
    records.reduce((map, r) => {
      if (r.leadSource) {
        map.set(r.leadSource, (map.get(r.leadSource) || 0) + r.commissionDue);
      }
      return map;
    }, new Map<string, number>())
  ).map(([name, value]) => ({ name, value }));

  const stageData = [
    { stage: 'Qualified', value: summary?.forecast90d ? summary.forecast90d * 0.3 : 0, prob: 30 },
    { stage: 'Proposal', value: summary?.forecast90d ? summary.forecast90d * 0.5 : 0, prob: 50 },
    { stage: 'Negotiation', value: summary?.forecast90d ? summary.forecast90d * 0.7 : 0, prob: 70 },
    { stage: 'Closed Won', value: summary?.commissionDue || 0, prob: 100 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:gap-0 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Commissions</h1>
          <p className="text-muted-foreground mt-1">Track sales commissions and payouts</p>
        </div>
        <div className="w-full sm:w-auto self-center flex justify-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn('w-[140px] justify-start text-left font-normal', !dateFrom && 'text-muted-foreground')}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateFrom ? format(dateFrom, 'MMM d, yyyy') : 'From'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn('w-[140px] justify-start text-left font-normal', !dateTo && 'text-muted-foreground')}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateTo ? format(dateTo, 'MMM d, yyyy') : 'To'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <DollarSign className="h-4 w-4" />
            Total Sales
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.totalSales) : '—'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <TrendingUp className="h-4 w-4" />
            Commission Due
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.commissionDue) : '—'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <CheckCircle2 className="h-4 w-4" />
            Paid
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.commissionPaid) : '—'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Clock className="h-4 w-4" />
            Outstanding
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.commissionOutstanding) : '—'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <BarChart3 className="h-4 w-4" />
            Forecast 30d
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.forecast30d) : '—'}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <BarChart3 className="h-4 w-4" />
            Forecast 90d
          </div>
          <div className="text-2xl font-bold">{summary ? formatCurrency(summary.forecast90d) : '—'}</div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Top Agents (Sales & Commission)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agentChartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Bar dataKey="sales" fill={COLORS[0]} name="Sales" />
              <Bar dataKey="commission" fill={COLORS[1]} name="Commission" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center">
            <Button variant="link" onClick={() => navigate('/commissions/agents')}>
              View All Agents →
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Commission by Project & Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Bar dataKey="pending" stackId="a" fill={COLORS[2]} name="Pending" />
              <Bar dataKey="approved" stackId="a" fill={COLORS[3]} name="Approved" />
              <Bar dataKey="paid" stackId="a" fill={COLORS[4]} name="Paid" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center">
            <Button variant="link" onClick={() => navigate('/commissions/projects')}>
              View All Projects →
            </Button>
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Commission by Lead Source</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={sourceData} cx="50%" cy="50%" labelLine={false} label={(entry) => entry.name} outerRadius={100} fill="#8884d8" dataKey="value">
                {sourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Forecast Funnel (by Stage)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Bar dataKey="value" fill={COLORS[1]} name="Expected Commission" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Quick Links */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <Button onClick={() => navigate('/commissions/agents')}>View Agents</Button>
          <Button onClick={() => navigate('/commissions/projects')} variant="outline">
            View Projects
          </Button>
          <Button onClick={() => navigate('/commissions/payouts')} variant="outline">
            Manage Payouts
          </Button>
        </div>
      </Card>

      <div className="text-xs text-muted-foreground text-center py-2">Demo data for visualization purposes</div>
    </div>
  );
}
