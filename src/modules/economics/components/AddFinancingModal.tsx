import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Financing {
  id: string;
  name: string;
  type: string;
  project?: string;
  principalAmount: number;
  interestRate: number;
  termYears: number;
  monthlyInstallment: number;
  nextDueDate: string;
  outstandingBalance: number;
  status: string;
  bank?: string;
  startDate?: string;
}

interface AddFinancingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  financing?: Financing;
  onSave: (financing: any) => void;
}

export function AddFinancingModal({
  open,
  onOpenChange,
  financing,
  onSave,
}: AddFinancingModalProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState("mortgage");
  const [project, setProject] = useState("");
  const [bank, setBank] = useState("");
  const [principalAmount, setPrincipalAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [termYears, setTermYears] = useState("");
  const [amortizationType, setAmortizationType] = useState("french");
  const [startDate, setStartDate] = useState<Date>();
  const [firstInstallmentDate, setFirstInstallmentDate] = useState<Date>();
  const [ltv, setLtv] = useState("");
  const [dscr, setDscr] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (financing) {
      setName(financing.name);
      setType(financing.type);
      setProject(financing.project || "");
      setBank(financing.bank || "");
      setPrincipalAmount(financing.principalAmount.toString());
      setInterestRate(financing.interestRate.toString());
      setTermYears(financing.termYears.toString());
      if (financing.startDate) setStartDate(new Date(financing.startDate));
      if (financing.nextDueDate) setFirstInstallmentDate(new Date(financing.nextDueDate));
    } else {
      setName("");
      setType("mortgage");
      setProject("");
      setBank("");
      setPrincipalAmount("");
      setInterestRate("");
      setTermYears("");
      setAmortizationType("french");
      setStartDate(undefined);
      setFirstInstallmentDate(undefined);
      setLtv("");
      setDscr("");
      setNotes("");
    }
  }, [financing, open]);

  const calculateMonthlyInstallment = () => {
    const P = parseFloat(principalAmount) || 0;
    const r = (parseFloat(interestRate) || 0) / 100 / 12;
    const n = (parseFloat(termYears) || 0) * 12;
    
    if (P === 0 || r === 0 || n === 0) return 0;
    
    // French amortization formula
    const M = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(M);
  };

  const handleSave = () => {
    if (!name || !principalAmount || !interestRate || !termYears || !firstInstallmentDate) {
      return;
    }

    const monthlyInstallment = calculateMonthlyInstallment();

    const financingData = {
      name,
      type,
      project: project || undefined,
      bank: bank || undefined,
      principalAmount: parseFloat(principalAmount),
      interestRate: parseFloat(interestRate),
      termYears: parseFloat(termYears),
      monthlyInstallment,
      nextDueDate: format(firstInstallmentDate, "yyyy-MM-dd"),
      startDate: startDate ? format(startDate, "yyyy-MM-dd") : undefined,
      ltv: ltv ? parseFloat(ltv) : undefined,
      dscr: dscr ? parseFloat(dscr) : undefined,
      notes: notes || undefined,
    };

    onSave(financingData);
  };

  // Generate preview schedule (UI only)
  const generateSchedulePreview = () => {
    const monthlyPayment = calculateMonthlyInstallment();
    const principal = parseFloat(principalAmount) || 0;
    const rate = (parseFloat(interestRate) || 0) / 100 / 12;
    
    const preview = [];
    let balance = principal;
    
    for (let i = 1; i <= Math.min(12, (parseFloat(termYears) || 0) * 12); i++) {
      const interest = balance * rate;
      const principalPart = monthlyPayment - interest;
      balance -= principalPart;
      
      preview.push({
        installment: i,
        dueDate: firstInstallmentDate ? format(
          new Date(firstInstallmentDate.getFullYear(), firstInstallmentDate.getMonth() + i, firstInstallmentDate.getDate()),
          "yyyy-MM-dd"
        ) : "—",
        principal: Math.round(principalPart),
        interest: Math.round(interest),
        total: monthlyPayment,
      });
    }
    
    return preview;
  };

  const schedulePreview = principalAmount && interestRate && termYears && firstInstallmentDate
    ? generateSchedulePreview()
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {financing ? "Edit Financing Instrument" : "Add Financing Instrument"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Basic Information</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Financing Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Primary Construction Mortgage"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Financing Type *</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger id="type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mortgage">Mortgage</SelectItem>
                    <SelectItem value="credit_line">Credit Line</SelectItem>
                    <SelectItem value="bridge_loan">Bridge Loan</SelectItem>
                    <SelectItem value="partner_loan">Partner Loan</SelectItem>
                    <SelectItem value="construction_loan">Construction Loan</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="project">Associated Project (Optional)</Label>
                <Select value={project} onValueChange={setProject}>
                  <SelectTrigger id="project">
                    <SelectValue placeholder="Select a project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None</SelectItem>
                    <SelectItem value="Residenza Milano Centro">Residenza Milano Centro</SelectItem>
                    <SelectItem value="Villa Verde">Villa Verde</SelectItem>
                    <SelectItem value="Other Project">Other Project</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bank">Bank / Institution</Label>
                <Input
                  id="bank"
                  placeholder="e.g., UniCredit, Intesa Sanpaolo"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Financial Parameters */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Financial Parameters</h3>
            
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="principal">Principal Amount (€) *</Label>
                <Input
                  id="principal"
                  type="number"
                  placeholder="0.00"
                  value={principalAmount}
                  onChange={(e) => setPrincipalAmount(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rate">Interest Rate (%) *</Label>
                <Input
                  id="rate"
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="term">Duration (Years) *</Label>
                <Input
                  id="term"
                  type="number"
                  placeholder="0"
                  value={termYears}
                  onChange={(e) => setTermYears(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="amortization">Amortization Type</Label>
                <Select value={amortizationType} onValueChange={setAmortizationType}>
                  <SelectTrigger id="amortization">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="french">French / Standard</SelectItem>
                    <SelectItem value="bullet">Bullet</SelectItem>
                    <SelectItem value="interest_only">Interest-Only</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>First Installment Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !firstInstallmentDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {firstInstallmentDate ? format(firstInstallmentDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={firstInstallmentDate}
                      onSelect={setFirstInstallmentDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {schedulePreview.length > 0 && (
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <Label>Calculated Monthly Installment:</Label>
                  <Badge variant="secondary" className="text-base">
                    €{calculateMonthlyInstallment().toLocaleString()}
                  </Badge>
                </div>
              </div>
            )}
          </div>

          {/* Repayment Schedule Preview */}
          {schedulePreview.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-sm">Repayment Schedule (Preview)</h3>
                <p className="text-xs text-muted-foreground">
                  Schedule generated for UI preview only. No backend logic.
                </p>
              </div>
              
              <div className="border rounded-lg max-h-[300px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Installment #</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Principal</TableHead>
                      <TableHead>Interest</TableHead>
                      <TableHead>Total Payment</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schedulePreview.map((row) => (
                      <TableRow key={row.installment}>
                        <TableCell>{row.installment}</TableCell>
                        <TableCell>{row.dueDate}</TableCell>
                        <TableCell>€{row.principal.toLocaleString()}</TableCell>
                        <TableCell>€{row.interest.toLocaleString()}</TableCell>
                        <TableCell className="font-medium">€{row.total.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Risk & Ratios */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm">Risk & Ratios (UI Placeholders)</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ltv">LTV (Loan-to-Value) %</Label>
                <Input
                  id="ltv"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 65.0"
                  value={ltv}
                  onChange={(e) => setLtv(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dscr">DSCR (Debt Service Coverage Ratio)</Label>
                <Input
                  id="dscr"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 1.45"
                  value={dscr}
                  onChange={(e) => setDscr(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Coverage Notes</Label>
              <Textarea
                id="notes"
                placeholder="Additional notes about coverage, covenants, or risk analysis..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            {financing ? "Update Financing" : "Save Financing"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
