import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Search, Download, CheckCircle2, Calendar as CalendarIcon } from 'lucide-react';
import { listCommissionRecords, approvePayout, markPaid } from '@/services/commissionService';
import { CommissionRecord, CommissionStatus } from '@/types/commission';
import { toast } from 'sonner';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function PayoutsPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<CommissionRecord[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [payoutDate, setPayoutDate] = useState<Date>(new Date());

  useEffect(() => {
    loadRecords();
  }, [statusFilter]);

  const loadRecords = async () => {
    const filters: any = {};
    if (statusFilter !== 'all') {
      filters.status = [statusFilter as CommissionStatus];
    }
    const data = await listCommissionRecords(filters);
    setRecords(data);
  };

  const filteredRecords = records.filter(
    (r) =>
      r.agentName.toLowerCase().includes(search.toLowerCase()) ||
      r.projectName?.toLowerCase().includes(search.toLowerCase()) ||
      r.unitCode?.toLowerCase().includes(search.toLowerCase())
  );

  const formatCurrency = (amount: number) => `€${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredRecords.map((r) => r.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    const newSet = new Set(selectedIds);
    if (checked) {
      newSet.add(id);
    } else {
      newSet.delete(id);
    }
    setSelectedIds(newSet);
  };

  const handleApprove = async () => {
    if (selectedIds.size === 0) {
      toast.error('No records selected');
      return;
    }
    await approvePayout(Array.from(selectedIds));
    toast.success(`Approved ${selectedIds.size} commission(s)`);
    setSelectedIds(new Set());
    loadRecords();
  };

  const handleMarkPaid = async () => {
    if (selectedIds.size === 0) {
      toast.error('No records selected');
      return;
    }
    await markPaid(Array.from(selectedIds), payoutDate.toISOString());
    toast.success(`Marked ${selectedIds.size} commission(s) as paid`);
    setSelectedIds(new Set());
    loadRecords();
  };

  const exportCSV = () => {
    const headers = ['Agent', 'Project', 'Unit', 'Deal Amount', 'Rate %', 'Commission Due', 'Status', 'Close Date', 'Payout Date'];
    const rows = filteredRecords.map((r) => [
      r.agentName,
      r.projectName || '',
      r.unitCode || '',
      r.dealAmount,
      r.ratePct,
      r.commissionDue,
      r.status,
      r.closeDate || '',
      r.payoutDate || '',
    ]);
    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'payouts.csv';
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
            <h1 className="text-3xl font-serif font-bold">Commission Payouts</h1>
            <p className="text-muted-foreground">Manage and process commission payments</p>
          </div>
        </div>
        <Button onClick={exportCSV} className='self-end sm:self-auto' variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2 flex-1">
            <Search className="h-4 w-4 text-muted-foreground " />
            <Input className='placeholder:text-sm' placeholder="Search by agent, project, unit..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] self-end sm:self-auto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="APPROVED">Approved</SelectItem>
              <SelectItem value="PAID">Paid</SelectItem>
              <SelectItem value="REVERSED">Reversed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {selectedIds.size > 0 && (
        <Card className="p-4 bg-muted/50">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">{selectedIds.size} selected</div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleApprove} variant="outline">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve
              </Button>
              <Popover>
                <PopoverTrigger asChild>
                  <Button size="sm">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Mark Paid on {format(payoutDate, 'MMM d')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar mode="single" selected={payoutDate} onSelect={(d) => d && setPayoutDate(d)} initialFocus />
                  <div className="p-3 border-t">
                    <Button size="sm" className="w-full" onClick={handleMarkPaid}>
                      Confirm Payment
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="p-4">
                  <Checkbox
                    checked={selectedIds.size === filteredRecords.length && filteredRecords.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="text-left p-4 font-semibold">Agent</th>
                <th className="text-left p-4 font-semibold">Project</th>
                <th className="text-left p-4 font-semibold">Unit</th>
                <th className="text-right p-4 font-semibold">Deal Amount</th>
                <th className="text-right p-4 font-semibold">Rate</th>
                <th className="text-right p-4 font-semibold">Commission</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Close Date</th>
                <th className="text-left p-4 font-semibold">Payout Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className="border-b hover:bg-muted/50">
                  <td className="p-4">
                    <Checkbox checked={selectedIds.has(record.id)} onCheckedChange={(checked) => handleSelectOne(record.id, !!checked)} />
                  </td>
                  <td className="p-4">{record.agentName}</td>
                  <td className="p-4">{record.projectName}</td>
                  <td className="p-4">{record.unitCode}</td>
                  <td className="p-4 text-right">{formatCurrency(record.dealAmount)}</td>
                  <td className="p-4 text-right">{record.ratePct.toFixed(2)}%</td>
                  <td className="p-4 text-right font-semibold">{formatCurrency(record.commissionDue)}</td>
                  <td className="p-4">
                    <Badge
                      variant={
                        record.status === 'PAID'
                          ? 'default'
                          : record.status === 'APPROVED'
                          ? 'secondary'
                          : record.status === 'REVERSED'
                          ? 'destructive'
                          : 'outline'
                      }
                    >
                      {record.status}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{record.closeDate ? new Date(record.closeDate).toLocaleDateString() : '—'}</td>
                  <td className="p-4 text-sm text-muted-foreground">{record.payoutDate ? new Date(record.payoutDate).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="text-xs text-muted-foreground text-center py-2">Demo data for visualization purposes</div>
    </div>
  );
}
