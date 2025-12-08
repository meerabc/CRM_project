import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Download } from 'lucide-react';
import { getAgentCommissionSummaries, listCommissionRecords } from '@/services/commissionService';
import { AgentCommissionSummary, CommissionRecord } from '@/types/commission';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

export default function AgentsCommissions() {
  const navigate = useNavigate();
  const [agents, setAgents] = useState<AgentCommissionSummary[]>([]);
  const [search, setSearch] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<AgentCommissionSummary | null>(null);
  const [agentDeals, setAgentDeals] = useState<CommissionRecord[]>([]);

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    const data = await getAgentCommissionSummaries();
    setAgents(data);
  };

  const handleAgentClick = async (agent: AgentCommissionSummary) => {
    setSelectedAgent(agent);
    const deals = await listCommissionRecords({ agentId: agent.agentId });
    setAgentDeals(deals);
  };

  const filteredAgents = agents.filter((a) => a.agentName.toLowerCase().includes(search.toLowerCase()));

  const formatCurrency = (amount: number) => `€${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const exportCSV = () => {
    const headers = ['Agent', 'Deals', 'Sales', 'Commission Due', 'Paid', 'Outstanding', 'Conversion Rate', 'Avg Deal'];
    const rows = filteredAgents.map((a) => [
      a.agentName,
      a.dealsCount,
      a.totalSales,
      a.commissionDue,
      a.commissionPaid,
      a.commissionOutstanding,
      `${(a.conversionRate * 100).toFixed(1)}%`,
      a.avgDealSize,
    ]);
    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agents-commissions.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div className="flex gap-0 sm:gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/commissions')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-serif font-bold">Commissions by Agent</h1>
            <p className="text-muted-foreground">Individual agent performance and payouts</p>
          </div>
        </div>
        <Button onClick={exportCSV} className='self-end sm:self-auto' variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left p-4 font-semibold">Agent</th>
                <th className="text-right p-4 font-semibold">Deals</th>
                <th className="text-right p-4 font-semibold">Sales</th>
                <th className="text-right p-4 font-semibold">Commission Due</th>
                <th className="text-right p-4 font-semibold">Paid</th>
                <th className="text-right p-4 font-semibold">Outstanding</th>
                <th className="text-right p-4 font-semibold">Conv. Rate</th>
                <th className="text-right p-4 font-semibold">Avg Deal</th>
                <th className="text-left p-4 font-semibold">Top Sources</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgents.map((agent) => (
                <tr
                  key={agent.agentId}
                  className="border-b hover:bg-muted/50 cursor-pointer"
                  onClick={() => handleAgentClick(agent)}
                >
                  <td className="p-4 font-medium">{agent.agentName}</td>
                  <td className="p-4 text-right">{agent.dealsCount}</td>
                  <td className="p-4 text-right">{formatCurrency(agent.totalSales)}</td>
                  <td className="p-4 text-right">{formatCurrency(agent.commissionDue)}</td>
                  <td className="p-4 text-right">{formatCurrency(agent.commissionPaid)}</td>
                  <td className="p-4 text-right">{formatCurrency(agent.commissionOutstanding)}</td>
                  <td className="p-4 text-right">{(agent.conversionRate * 100).toFixed(1)}%</td>
                  <td className="p-4 text-right">{formatCurrency(agent.avgDealSize)}</td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      {agent.topLeadSources.map((s) => (
                        <Badge key={s.source} variant="outline">
                          {s.source}
                        </Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={!!selectedAgent} onOpenChange={() => setSelectedAgent(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedAgent?.agentName} — Commission Details</DialogTitle>
            <DialogDescription>All deals and commissions for this agent</DialogDescription>
          </DialogHeader>

          {selectedAgent && (
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Deals</div>
                  <div className="text-xl font-bold">{selectedAgent.dealsCount}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Total Sales</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedAgent.totalSales)}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Commission Due</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedAgent.commissionDue)}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Outstanding</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedAgent.commissionOutstanding)}</div>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Deals</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="text-left p-2">Project</th>
                        <th className="text-left p-2">Unit</th>
                        <th className="text-right p-2">Amount</th>
                        <th className="text-right p-2">Commission</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Close Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agentDeals.map((deal) => (
                        <tr key={deal.id} className="border-b">
                          <td className="p-2">{deal.projectName}</td>
                          <td className="p-2">{deal.unitCode}</td>
                          <td className="p-2 text-right">{formatCurrency(deal.dealAmount)}</td>
                          <td className="p-2 text-right">{formatCurrency(deal.commissionDue)}</td>
                          <td className="p-2">
                            <Badge variant={deal.status === 'PAID' ? 'default' : 'secondary'}>{deal.status}</Badge>
                          </td>
                          <td className="p-2">{deal.closeDate ? new Date(deal.closeDate).toLocaleDateString() : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <div className="text-xs text-muted-foreground text-center py-2">Demo data for visualization purposes</div>
    </div>
  );
}
