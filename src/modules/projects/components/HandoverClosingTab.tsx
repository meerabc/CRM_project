import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ChevronDown, 
  FileText, 
  Download,
  Eye,
  Edit,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { UnitBuyerPackageModal } from "./UnitBuyerPackageModal";

interface ChecklistItem {
  id: string;
  name: string;
  status: "completed" | "in_progress" | "incomplete";
  lastUpdate: string;
  responsible: string;
}

interface Unit {
  id: string;
  code: string;
  buyerName?: string;
  documentsAvailable: number;
  missingItems: number;
  status: "ready" | "incomplete";
}

export function HandoverClosingTab() {
  const [completionOpen, setCompletionOpen] = useState(true);
  const [notaryOpen, setNotaryOpen] = useState(true);
  const [buyerOpen, setBuyerOpen] = useState(true);
  const [economicsOpen, setEconomicsOpen] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [buyerModalOpen, setBuyerModalOpen] = useState(false);

  // Mock data
  const checklistItems: ChecklistItem[] = [
    { id: "1", name: "All technical certifications uploaded", status: "completed", lastUpdate: "2024-01-15", responsible: "Marco Rossi" },
    { id: "2", name: "System maintenance books available", status: "completed", lastUpdate: "2024-01-14", responsible: "Laura Bianchi" },
    { id: "3", name: "Safety documents complete (PSC/POS/DVR)", status: "in_progress", lastUpdate: "2024-01-10", responsible: "Paolo Verdi" },
    { id: "4", name: "All site reports closed", status: "completed", lastUpdate: "2024-01-12", responsible: "Marco Rossi" },
    { id: "5", name: "Final testing and inspections completed", status: "in_progress", lastUpdate: "2024-01-08", responsible: "Laura Bianchi" },
    { id: "6", name: "Variations approved and finalized", status: "completed", lastUpdate: "2024-01-11", responsible: "Marco Rossi" },
    { id: "7", name: "Work phases 100% completed in Work Planning", status: "incomplete", lastUpdate: "2024-01-05", responsible: "Paolo Verdi" },
    { id: "8", name: "Project free of open critical events", status: "in_progress", lastUpdate: "2024-01-09", responsible: "Laura Bianchi" },
  ];

  const units: Unit[] = [
    { id: "1", code: "A-101", buyerName: "Giovanni Russo", documentsAvailable: 8, missingItems: 1, status: "incomplete" },
    { id: "2", code: "A-102", buyerName: "Maria Conti", documentsAvailable: 9, missingItems: 0, status: "ready" },
    { id: "3", code: "A-103", documentsAvailable: 5, missingItems: 4, status: "incomplete" },
    { id: "4", code: "B-201", buyerName: "Antonio Ferrari", documentsAvailable: 9, missingItems: 0, status: "ready" },
    { id: "5", code: "B-202", documentsAvailable: 6, missingItems: 3, status: "incomplete" },
  ];

  const completedCount = checklistItems.filter(item => item.status === "completed").length;
  const completionPercentage = (completedCount / checklistItems.length) * 100;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20"><CheckCircle2 className="w-3 h-3 mr-1" />Completed</Badge>;
      case "in_progress":
        return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400 hover:bg-blue-500/20"><Clock className="w-3 h-3 mr-1" />In Progress</Badge>;
      case "incomplete":
        return <Badge className="bg-orange-500/10 text-orange-700 dark:text-orange-400 hover:bg-orange-500/20"><XCircle className="w-3 h-3 mr-1" />Incomplete</Badge>;
      default:
        return null;
    }
  };

  const getUnitStatusBadge = (status: string) => {
    switch (status) {
      case "ready":
        return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20">Ready</Badge>;
      case "incomplete":
        return <Badge className="bg-orange-500/10 text-orange-700 dark:text-orange-400 hover:bg-orange-500/20">Incomplete</Badge>;
      default:
        return null;
    }
  };

  const handleUnitView = (unit: Unit) => {
    setSelectedUnit(unit);
    setBuyerModalOpen(true);
  };

  return (
    <div className="space-y-6 p-6">
      {/* 1️⃣ Completion Checklist */}
      <Collapsible open={completionOpen} onOpenChange={setCompletionOpen}>
        <Card>
          <CollapsibleTrigger className="w-full">
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <CardTitle className="text-xl">Completion Checklist</CardTitle>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">
                    {completedCount} of {checklistItems.length} completed
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform ${completionOpen ? "rotate-180" : ""}`} />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={completionPercentage} className="h-2" />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Item Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Update</TableHead>
                    <TableHead>Responsible</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {checklistItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Checkbox checked={item.status === "completed"} />
                      </TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell className="text-muted-foreground">{item.lastUpdate}</TableCell>
                      <TableCell className="text-muted-foreground">{item.responsible}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* 2️⃣ Notary Package */}
      <Collapsible open={notaryOpen} onOpenChange={setNotaryOpen}>
        <Card>
          <CollapsibleTrigger className="w-full">
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <CardTitle className="text-xl">Notary Package (Dossier Notaio)</CardTitle>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${notaryOpen ? "rotate-180" : ""}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-6">
              <CardDescription className="text-base">
                This package includes all required technical and administrative documents for the notary closing.
              </CardDescription>

              <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground mb-3">Documents Included:</h4>
                <div className="grid gap-2">
                  {[
                    "Permits (CILA/SCIA/Building Permit)",
                    "Land Registry / Catasto updates",
                    "Technical certifications",
                    "Variations approved",
                    "Updated plans & drawings",
                    "Safety documents (where applicable)"
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm p-2 rounded-md bg-muted/30">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full sm:w-auto" size="lg">
                <Download className="w-4 h-4 mr-2" />
                Generate Notary Package (PDF/ZIP)
              </Button>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* 3️⃣ Buyer Package (per unit) */}
      <Collapsible open={buyerOpen} onOpenChange={setBuyerOpen}>
        <Card>
          <CollapsibleTrigger className="w-full">
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <CardTitle className="text-xl">Buyer Package (per Unit)</CardTitle>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${buyerOpen ? "rotate-180" : ""}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Unit Code</TableHead>
                    <TableHead>Buyer Name</TableHead>
                    <TableHead>Documents Available</TableHead>
                    <TableHead>Missing Items</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {units.map((unit) => (
                    <TableRow key={unit.id}>
                      <TableCell className="font-medium">{unit.code}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {unit.buyerName || <span className="italic">Not assigned</span>}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="gap-1">
                          <FileText className="w-3 h-3" />
                          {unit.documentsAvailable}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {unit.missingItems > 0 ? (
                          <Badge variant="outline" className="gap-1 text-orange-600">
                            <XCircle className="w-3 h-3" />
                            {unit.missingItems}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>{getUnitStatusBadge(unit.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleUnitView(unit)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleUnitView(unit)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* 4️⃣ Final Economics Summary */}
      <Collapsible open={economicsOpen} onOpenChange={setEconomicsOpen}>
        <Card>
          <CollapsibleTrigger className="w-full">
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <CardTitle className="text-xl">Final Economics Summary</CardTitle>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${economicsOpen ? "rotate-180" : ""}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Budget Finalization */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Budget Finalization</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Budget (initial)</span>
                        <span className="font-medium">€2,500,000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Final Cost</span>
                        <span className="font-medium">€2,380,000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Variations Cost Total</span>
                        <span className="font-medium">€80,000</span>
                      </div>
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Difference vs Budget</span>
                          <div className="flex items-center gap-2">
                            <TrendingDown className="w-4 h-4 text-green-500" />
                            <span className="font-bold text-green-600">-€120,000 (-4.8%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Final Margin */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Final Margin</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Predicted Margin</span>
                        <span className="font-medium">€600,000 (24%)</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Actual Margin</span>
                        <span className="font-medium">€720,000 (30.3%)</span>
                      </div>
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Delta</span>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="font-bold text-green-600">+€120,000 (+6.3%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Final Cashflow Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Final Cashflow Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Inflows</span>
                        <span className="font-medium text-green-600">€3,100,000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Outflows</span>
                        <span className="font-medium text-red-600">€2,380,000</span>
                      </div>
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Net Position</span>
                          <span className="font-bold text-green-600">€720,000</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: "76.8%" }}></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">76.8% of outflows covered</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Project ROI */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Project ROI</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">ROI %</span>
                        <span className="font-bold text-2xl text-green-600">30.3%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Payback Period</span>
                        <span className="font-medium">18 months</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Project Duration</span>
                        <span className="font-medium">24 months</span>
                      </div>
                    </div>
                    <Badge className="w-full justify-center bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Excellent Performance
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Buyer Package Modal */}
      <UnitBuyerPackageModal 
        open={buyerModalOpen}
        onOpenChange={setBuyerModalOpen}
        unit={selectedUnit}
      />
    </div>
  );
}
