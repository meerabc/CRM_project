import { useState } from "react";
import {
  FileText,
  ClipboardList,
  FileCheck,
  GitBranch,
  DollarSign,
  Plus,
  Eye,
  Edit,
  Download,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  Image as ImageIcon,
  Paperclip,
  Calendar,
  CloudRain,
  Sun,
  Cloud,
  AlertTriangle,
  Wrench,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { WorkLogModal } from "./WorkLogModal";
import { SiteReportModal } from "./SiteReportModal";
import { ODSModal } from "./ODSModal";
import { VariationModal } from "./VariationModal";
import { SALModal } from "./SALModal";
import { CriticalEventsModal } from "./CriticalEventsModal";

type WorkLogEntry = {
  id: string;
  date: string;
  weather: "sunny" | "cloudy" | "rain" | "storms";
  notes: string;
  photoCount: number;
  author: string;
};

type SiteReport = {
  id: string;
  title: string;
  date: string;
  participants: string[];
  notes: string;
  attachmentCount: number;
  status: "draft" | "final";
};

type ODS = {
  id: string;
  number: string;
  date: string;
  summary: string;
  linkedPhase?: string;
  status: "issued" | "in-progress" | "completed";
  attachmentCount: number;
};

type Variation = {
  id: string;
  code: string;
  requestDate: string;
  summary: string;
  estimatedCost: number;
  approvalStatus: "requested" | "approved" | "rejected";
  budgetImpact: boolean;
  timelineImpact: boolean;
};

type SAL = {
  id: string;
  number: string;
  period: string;
  progressPercent: number;
  amountRequested: number;
  dlVerification: "pending" | "verified" | "rejected";
  developerApproval: "pending" | "approved" | "rejected";
  paymentStatus: "pending" | "paid";
};

type CriticalEvent = {
  id: string;
  type: "technical" | "variation" | "suspension" | "safety";
  date: string;
  summary: string;
  status: "open" | "in-progress" | "closed";
  linkedReport?: boolean;
  linkedODS?: boolean;
  linkedVariation?: boolean;
  timelineImpact?: number;
  budgetImpact?: number;
};

export function SiteSupervisionTab() {
  const [workLogOpen, setWorkLogOpen] = useState(true);
  const [criticalEventsOpen, setCriticalEventsOpen] = useState(true);
  const [reportsOpen, setReportsOpen] = useState(true);
  const [odsOpen, setOdsOpen] = useState(true);
  const [variationsOpen, setVariationsOpen] = useState(true);
  const [salOpen, setSalOpen] = useState(true);

  const [workLogModalOpen, setWorkLogModalOpen] = useState(false);
  const [criticalEventsModalOpen, setCriticalEventsModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [odsModalOpen, setOdsModalOpen] = useState(false);
  const [variationModalOpen, setVariationModalOpen] = useState(false);
  const [salModalOpen, setSalModalOpen] = useState(false);

  // Mock data
  const [workLogs] = useState<WorkLogEntry[]>([
    {
      id: "1",
      date: "2024-11-10",
      weather: "sunny",
      notes: "Completata gettata pilastri secondo piano. Squadra al completo.",
      photoCount: 12,
      author: "Ing. Marco Bianchi",
    },
    {
      id: "2",
      date: "2024-11-09",
      weather: "rain",
      notes: "Lavori sospesi per pioggia. Controllo impermeabilizzazioni.",
      photoCount: 3,
      author: "Geom. Luigi Rossi",
    },
  ]);

  const [criticalEvents] = useState<CriticalEvent[]>([
    {
      id: "1",
      type: "suspension",
      date: "2024-11-09",
      summary: "Lavori sospesi per condizioni meteo avverse - piogge intense",
      status: "closed",
      linkedReport: true,
      linkedODS: false,
      linkedVariation: false,
      timelineImpact: 2,
      budgetImpact: 0,
    },
    {
      id: "2",
      type: "technical",
      date: "2024-11-05",
      summary: "Rilevate difformità negli impianti elettrici rispetto al progetto",
      status: "in-progress",
      linkedReport: true,
      linkedODS: true,
      linkedVariation: true,
      timelineImpact: 5,
      budgetImpact: 8500,
    },
    {
      id: "3",
      type: "safety",
      date: "2024-10-28",
      summary: "Incidente lieve - operaio scivolato su superficie bagnata",
      status: "closed",
      linkedReport: true,
      linkedODS: false,
      linkedVariation: false,
      timelineImpact: 0,
      budgetImpact: 0,
    },
  ]);

  const [reports] = useState<SiteReport[]>([
    {
      id: "1",
      title: "Riunione di coordinamento settimanale",
      date: "2024-11-08",
      participants: ["DL", "Impresa", "CSE", "Progettista"],
      notes: "Discusse varianti impianti elettrici. Approvato cronoprogramma fase 3.",
      attachmentCount: 2,
      status: "final",
    },
    {
      id: "2",
      title: "Verbale sopralluogo committente",
      date: "2024-11-05",
      participants: ["Committente", "DL", "PM"],
      notes: "Verifica avanzamento lavori. Richieste modifiche finiture.",
      attachmentCount: 1,
      status: "draft",
    },
  ]);

  const [odsList] = useState<ODS[]>([
    {
      id: "1",
      number: "ODS-024-001",
      date: "2024-11-07",
      summary: "Ripresa impermeabilizzazione terrazzo zona B",
      linkedPhase: "Finishes",
      status: "in-progress",
      attachmentCount: 1,
    },
    {
      id: "2",
      number: "ODS-024-002",
      date: "2024-11-01",
      summary: "Integrazione pluviali secondo piano",
      linkedPhase: "MEP Systems",
      status: "completed",
      attachmentCount: 0,
    },
  ]);

  const [variations] = useState<Variation[]>([
    {
      id: "1",
      code: "VAR-001",
      requestDate: "2024-10-15",
      summary: "Modifica tracciati impianto elettrico",
      estimatedCost: 8500,
      approvalStatus: "approved",
      budgetImpact: true,
      timelineImpact: false,
    },
    {
      id: "2",
      code: "VAR-002",
      requestDate: "2024-11-02",
      summary: "Cambio tipologia pavimentazione zona living",
      estimatedCost: 12000,
      approvalStatus: "requested",
      budgetImpact: true,
      timelineImpact: true,
    },
  ]);

  const [salList] = useState<SAL[]>([
    {
      id: "1",
      number: "SAL-001",
      period: "01/09/2024 - 30/09/2024",
      progressPercent: 35,
      amountRequested: 350000,
      dlVerification: "verified",
      developerApproval: "approved",
      paymentStatus: "paid",
    },
    {
      id: "2",
      number: "SAL-002",
      period: "01/10/2024 - 31/10/2024",
      progressPercent: 58,
      amountRequested: 230000,
      dlVerification: "verified",
      developerApproval: "pending",
      paymentStatus: "pending",
    },
  ]);

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case "sunny":
        return <Sun className="h-4 w-4 text-yellow-500" />;
      case "cloudy":
        return <Cloud className="h-4 w-4 text-gray-500" />;
      case "rain":
      case "storms":
        return <CloudRain className="h-4 w-4 text-blue-500" />;
      default:
        return <Sun className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Work Log Section */}
      <Collapsible open={workLogOpen} onOpenChange={setWorkLogOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {workLogOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <ClipboardList className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Work Log (Giornale dei Lavori)</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Daily construction activity tracking
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setWorkLogModalOpen(true)} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                New Work Log Entry
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Weather</TableHead>
                    <TableHead>Notes / Summary</TableHead>
                    <TableHead>Photos</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">{formatDate(log.date)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getWeatherIcon(log.weather)}
                          <span className="text-xs capitalize">{log.weather}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{log.notes}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <ImageIcon className="h-4 w-4" />
                          <span>{log.photoCount}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{log.author}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Critical Events Section */}
      <Collapsible open={criticalEventsOpen} onOpenChange={setCriticalEventsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {criticalEventsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <div>
                  <CardTitle className="text-lg">🛑 Critical Events</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Unexpected and exceptional site situations
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setCriticalEventsModalOpen(true)} size="sm" variant="destructive">
                <Plus className="h-4 w-4 mr-1" />
                Report Critical Event
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Summary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Linked Actions</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {criticalEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>
                        <Badge
                          variant={
                            event.type === "safety"
                              ? "destructive"
                              : event.type === "suspension"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {event.type === "technical"
                            ? "Technical Issue"
                            : event.type === "variation"
                            ? "Variation Request"
                            : event.type === "suspension"
                            ? "Work Suspension"
                            : "Safety Incident"}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{formatDate(event.date)}</TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{event.summary}</p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            event.status === "closed"
                              ? "default"
                              : event.status === "in-progress"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {event.status === "open"
                            ? "Open"
                            : event.status === "in-progress"
                            ? "In Progress"
                            : "Closed"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {event.linkedReport && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0"
                              onClick={() => setReportModalOpen(true)}
                              title="Linked Site Report"
                            >
                              <FileText className="h-4 w-4 text-primary" />
                            </Button>
                          )}
                          {event.linkedODS && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0"
                              onClick={() => setOdsModalOpen(true)}
                              title="Linked ODS"
                            >
                              <Wrench className="h-4 w-4 text-primary" />
                            </Button>
                          )}
                          {event.linkedVariation && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0"
                              onClick={() => setVariationModalOpen(true)}
                              title="Linked Variation"
                            >
                              <GitBranch className="h-4 w-4 text-primary" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {event.timelineImpact !== undefined && event.timelineImpact !== 0 && (
                            <Badge variant="secondary" className="text-xs">
                              <Calendar className="h-3 w-3 mr-1" />
                              {event.timelineImpact > 0 ? "+" : ""}
                              {event.timelineImpact}d
                            </Badge>
                          )}
                          {event.budgetImpact !== undefined && event.budgetImpact !== 0 && (
                            <Badge variant="secondary" className="text-xs">
                              <DollarSign className="h-3 w-3 mr-1" />
                              {formatCurrency(event.budgetImpact)}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Site Reports Section */}
      <Collapsible open={reportsOpen} onOpenChange={setReportsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {reportsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Site Reports (Verbali di Cantiere)</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Official site meeting reports and minutes
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setReportModalOpen(true)} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                New Site Report
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Participants</TableHead>
                    <TableHead>Decisions / Notes</TableHead>
                    <TableHead>Attachments</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.title}</TableCell>
                      <TableCell>{formatDate(report.date)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {report.participants.join(", ")}
                      </TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{report.notes}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Paperclip className="h-4 w-4" />
                          <span>{report.attachmentCount}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={report.status === "final" ? "default" : "secondary"}>
                          {report.status === "final" ? "Final" : "Draft"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Export PDF
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Service Orders (ODS) Section */}
      <Collapsible open={odsOpen} onOpenChange={setOdsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {odsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <FileCheck className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Service Orders (Ordini di Servizio - ODS)</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Instructions and orders issued by DL to contractors
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setOdsModalOpen(true)} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                New ODS
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ODS Number</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Summary</TableHead>
                    <TableHead>Linked Phase</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Attachments</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {odsList.map((ods) => (
                    <TableRow key={ods.id}>
                      <TableCell className="font-medium">{ods.number}</TableCell>
                      <TableCell>{formatDate(ods.date)}</TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{ods.summary}</p>
                      </TableCell>
                      <TableCell>
                        {ods.linkedPhase && (
                          <Badge variant="outline" className="text-xs">
                            {ods.linkedPhase}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            ods.status === "completed"
                              ? "default"
                              : ods.status === "in-progress"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {ods.status === "completed"
                            ? "Completed"
                            : ods.status === "in-progress"
                            ? "In Progress"
                            : "Issued"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Paperclip className="h-4 w-4" />
                          <span>{ods.attachmentCount}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Variations Section */}
      <Collapsible open={variationsOpen} onOpenChange={setVariationsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {variationsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <GitBranch className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Variations (Varianti)</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Project variations and change requests
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setVariationModalOpen(true)} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                New Variation
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Variation Code</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Summary</TableHead>
                    <TableHead>Estimated Cost</TableHead>
                    <TableHead>Approval Status</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {variations.map((variation) => (
                    <TableRow key={variation.id}>
                      <TableCell className="font-medium">{variation.code}</TableCell>
                      <TableCell>{formatDate(variation.requestDate)}</TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm line-clamp-2">{variation.summary}</p>
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(variation.estimatedCost)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            variation.approvalStatus === "approved"
                              ? "default"
                              : variation.approvalStatus === "rejected"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {variation.approvalStatus === "approved"
                            ? "Approved"
                            : variation.approvalStatus === "rejected"
                            ? "Rejected"
                            : "Requested"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {variation.budgetImpact && (
                            <Badge variant="outline" className="text-xs">
                              Budget
                            </Badge>
                          )}
                          {variation.timelineImpact && (
                            <Badge variant="outline" className="text-xs">
                              Timeline
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Progress Statements (SAL) Section */}
      <Collapsible open={salOpen} onOpenChange={setSalOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {salOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <DollarSign className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Progress Statements (SAL)</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Stato Avanzamento Lavori - Work progress billing
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => setSalModalOpen(true)} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Generate SAL
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SAL Number</TableHead>
                    <TableHead>Period Covered</TableHead>
                    <TableHead>Progress %</TableHead>
                    <TableHead>Amount Requested</TableHead>
                    <TableHead>DL Verification</TableHead>
                    <TableHead>Developer Approval</TableHead>
                    <TableHead>Payment Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salList.map((sal) => (
                    <TableRow key={sal.id}>
                      <TableCell className="font-medium">{sal.number}</TableCell>
                      <TableCell className="text-sm">{sal.period}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{sal.progressPercent}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(sal.amountRequested)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            sal.dlVerification === "verified"
                              ? "default"
                              : sal.dlVerification === "rejected"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {sal.dlVerification === "verified"
                            ? "Verified"
                            : sal.dlVerification === "rejected"
                            ? "Rejected"
                            : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            sal.developerApproval === "approved"
                              ? "default"
                              : sal.developerApproval === "rejected"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {sal.developerApproval === "approved"
                            ? "Approved"
                            : sal.developerApproval === "rejected"
                            ? "Rejected"
                            : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={sal.paymentStatus === "paid" ? "default" : "secondary"}>
                          {sal.paymentStatus === "paid" ? "Paid" : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Export PDF
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Modals */}
      <WorkLogModal open={workLogModalOpen} onOpenChange={setWorkLogModalOpen} />
      <CriticalEventsModal
        open={criticalEventsModalOpen}
        onOpenChange={setCriticalEventsModalOpen}
        onOpenSiteReport={() => {
          setCriticalEventsModalOpen(false);
          setReportModalOpen(true);
        }}
        onOpenODS={() => {
          setCriticalEventsModalOpen(false);
          setOdsModalOpen(true);
        }}
        onOpenVariation={() => {
          setCriticalEventsModalOpen(false);
          setVariationModalOpen(true);
        }}
        onOpenSafety={() => {
          setCriticalEventsModalOpen(false);
          // Link to Documents & Compliance tab - Safety section
          // This would require navigation or parent callback
        }}
      />
      <SiteReportModal open={reportModalOpen} onOpenChange={setReportModalOpen} />
      <ODSModal open={odsModalOpen} onOpenChange={setOdsModalOpen} />
      <VariationModal open={variationModalOpen} onOpenChange={setVariationModalOpen} />
      <SALModal open={salModalOpen} onOpenChange={setSalModalOpen} />
    </div>
  );
}
