import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Download } from 'lucide-react';
import { getProjectCommissionSummaries, listCommissionRecords } from '@/services/commissionService';
import { ProjectCommissionSummary, CommissionRecord } from '@/types/commission';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

export default function ProjectsCommissions() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectCommissionSummary[]>([]);
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectCommissionSummary | null>(null);
  const [projectDeals, setProjectDeals] = useState<CommissionRecord[]>([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getProjectCommissionSummaries();
    setProjects(data);
  };

  const handleProjectClick = async (project: ProjectCommissionSummary) => {
    setSelectedProject(project);
    const deals = await listCommissionRecords({ projectId: project.projectId });
    setProjectDeals(deals);
  };

  const filteredProjects = projects.filter((p) => p.projectName.toLowerCase().includes(search.toLowerCase()));

  const formatCurrency = (amount: number) => `€${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const exportCSV = () => {
    const headers = ['Project', 'Units Sold', 'Sales', 'Commission Due', 'Paid', 'Outstanding'];
    const rows = filteredProjects.map((p) => [
      p.projectName,
      p.unitsSold,
      p.totalSales,
      p.commissionDue,
      p.commissionPaid,
      p.commissionOutstanding,
    ]);
    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projects-commissions.csv';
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
            <h1 className="text-3xl font-serif font-bold">Commissions by Project</h1>
            <p className="text-muted-foreground">Project-level commission breakdown</p>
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
          <Input placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left p-4 font-semibold">Project</th>
                <th className="text-right p-4 font-semibold">Units Sold</th>
                <th className="text-right p-4 font-semibold">Sales</th>
                <th className="text-right p-4 font-semibold">Commission Due</th>
                <th className="text-right p-4 font-semibold">Paid</th>
                <th className="text-right p-4 font-semibold">Outstanding</th>
                <th className="text-left p-4 font-semibold">Top Agents</th>
                <th className="text-left p-4 font-semibold">Top Sources</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.projectId}
                  className="border-b hover:bg-muted/50 cursor-pointer"
                  onClick={() => handleProjectClick(project)}
                >
                  <td className="p-4 font-medium">{project.projectName}</td>
                  <td className="p-4 text-right">{project.unitsSold}</td>
                  <td className="p-4 text-right">{formatCurrency(project.totalSales)}</td>
                  <td className="p-4 text-right">{formatCurrency(project.commissionDue)}</td>
                  <td className="p-4 text-right">{formatCurrency(project.commissionPaid)}</td>
                  <td className="p-4 text-right">{formatCurrency(project.commissionOutstanding)}</td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      {project.topAgents.map((a) => (
                        <Badge key={a.agentId} variant="outline">
                          {a.agentName}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      {project.topSources.map((s) => (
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

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedProject?.projectName} — Commission Details</DialogTitle>
            <DialogDescription>All deals and commissions for this project</DialogDescription>
          </DialogHeader>

          {selectedProject && (
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Units Sold</div>
                  <div className="text-xl font-bold">{selectedProject.unitsSold}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Total Sales</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedProject.totalSales)}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Commission Due</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedProject.commissionDue)}</div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Outstanding</div>
                  <div className="text-xl font-bold">{formatCurrency(selectedProject.commissionOutstanding)}</div>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Units Breakdown</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="text-left p-2">Unit</th>
                        <th className="text-left p-2">Agent</th>
                        <th className="text-right p-2">Amount</th>
                        <th className="text-right p-2">Commission</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Close Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectDeals.map((deal) => (
                        <tr key={deal.id} className="border-b">
                          <td className="p-2">{deal.unitCode}</td>
                          <td className="p-2">{deal.agentName}</td>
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
