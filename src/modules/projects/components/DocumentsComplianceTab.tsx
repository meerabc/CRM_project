import { useState } from "react";
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Upload,
  Eye,
  Download,
  Edit,
  MoreVertical,
  Plus,
  Shield,
  Award,
  Calendar,
  Clock,
  ChevronDown,
  ChevronRight,
  AlertCircle,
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
import { DocumentModal } from "./DocumentModal";

type DocumentStatus = "missing" | "uploaded" | "expiring" | "expired";
type DocumentCategory = "permits" | "safety" | "certifications";

interface Document {
  id: string;
  type: string;
  name: string;
  issueDate?: string;
  expiryDate?: string;
  status: DocumentStatus;
  responsible?: string;
  checklistStatus?: "completed" | "incomplete";
  mandatory?: boolean;
  system?: string;
  checklist?: { id: string; label: string; checked: boolean }[];
}

export function DocumentsComplianceTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState<Document | null>(null);
  const [modalCategory, setModalCategory] = useState<DocumentCategory>("permits");
  const [permitsOpen, setPermitsOpen] = useState(true);
  const [safetyOpen, setSafetyOpen] = useState(true);
  const [certificationsOpen, setCertificationsOpen] = useState(true);

  // Mock data - in production this would come from backend
  const [permits, setPermits] = useState<Document[]>([
    {
      id: "1",
      type: "Building Permit",
      name: "Concessione Edilizia N. 2024/145",
      issueDate: "2024-01-15",
      expiryDate: "2025-01-15",
      status: "expiring",
      responsible: "Arch. Mario Rossi",
      checklist: [
        { id: "c1", label: "Signed", checked: true },
        { id: "c2", label: "Protocolled", checked: true },
        { id: "c3", label: "Uploaded", checked: false },
      ],
    },
    {
      id: "2",
      type: "SCIA",
      name: "SCIA Inizio Lavori",
      issueDate: "2024-02-01",
      status: "uploaded",
      responsible: "Geom. Luigi Bianchi",
      checklist: [
        { id: "c4", label: "Signed", checked: true },
        { id: "c5", label: "Submitted", checked: true },
      ],
    },
    {
      id: "3",
      type: "Land Registry",
      name: "Aggiornamento Catastale",
      status: "missing",
      responsible: "Studio Tecnico Associato",
    },
  ]);

  const [safetyDocs, setSafetyDocs] = useState<Document[]>([
    {
      id: "s1",
      type: "PSC",
      name: "Piano di Sicurezza e Coordinamento",
      issueDate: "2024-01-20",
      status: "uploaded",
      responsible: "Ing. Anna Verdi",
      checklistStatus: "completed",
      mandatory: true,
    },
    {
      id: "s2",
      type: "POS",
      name: "Piano Operativo di Sicurezza - Impresa Principale",
      status: "missing",
      mandatory: true,
    },
    {
      id: "s3",
      type: "DVR",
      name: "Documento Valutazione Rischi",
      issueDate: "2024-01-10",
      expiryDate: "2025-01-10",
      status: "expiring",
      responsible: "RSPP Marco Neri",
      checklistStatus: "incomplete",
      mandatory: true,
    },
    {
      id: "s4",
      type: "Safety Role",
      name: "CSE - Coordinatore Sicurezza Esecuzione",
      issueDate: "2024-01-15",
      status: "uploaded",
      responsible: "Ing. Paolo Ferrari",
      mandatory: true,
    },
  ]);

  const [certifications, setCertifications] = useState<Document[]>([
    {
      id: "ce1",
      type: "Electrical Certification",
      name: "Certificato Impianto Elettrico",
      system: "Electrical",
      status: "missing",
      responsible: "Elettricista Certificato",
    },
    {
      id: "ce2",
      type: "Plumbing Certification",
      name: "Certificato Impianto Idrico-Sanitario",
      system: "Plumbing",
      issueDate: "2024-03-15",
      status: "uploaded",
      responsible: "Idraulico Certificato",
    },
    {
      id: "ce3",
      type: "HVAC Certification",
      name: "Certificato Impianto Climatizzazione",
      system: "HVAC",
      status: "missing",
    },
  ]);

  // Calculate summary metrics
  const allDocs = [...permits, ...safetyDocs, ...certifications];
  const missingCount = allDocs.filter((d) => d.status === "missing").length;
  const expiringCount = allDocs.filter((d) => d.status === "expiring").length;
  const expiredCount = allDocs.filter((d) => d.status === "expired").length;
  
  const getOverallStatus = (): "compliant" | "at-risk" | "not-compliant" => {
    if (expiredCount > 0 || missingCount > 2) return "not-compliant";
    if (expiringCount > 0 || missingCount > 0) return "at-risk";
    return "compliant";
  };

  const overallStatus = getOverallStatus();

  const getStatusBadge = (status: DocumentStatus) => {
    const config: Record<DocumentStatus, { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
      missing: { variant: "outline", label: "Missing" },
      uploaded: { variant: "default", label: "Uploaded" },
      expiring: { variant: "secondary", label: "Expiring Soon" },
      expired: { variant: "destructive", label: "Expired" },
    };
    return <Badge variant={config[status].variant}>{config[status].label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleAddDocument = (category: DocumentCategory) => {
    setModalCategory(category);
    setEditingDocument(null);
    setIsModalOpen(true);
  };

  const handleEditDocument = (doc: Document, category: DocumentCategory) => {
    setModalCategory(category);
    setEditingDocument(doc);
    setIsModalOpen(true);
  };

  const handleSaveDocument = (document: Partial<Document>) => {
    // In production, this would save to backend
    console.log("Saving document:", document, "Category:", modalCategory);
    setIsModalOpen(false);
    setEditingDocument(null);
  };

  return (
    <div className="space-y-6">
      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className={`border-l-4 ${
          overallStatus === "compliant" ? "border-l-primary" :
          overallStatus === "at-risk" ? "border-l-secondary" :
          "border-l-destructive"
        }`}>
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Overall Status</CardDescription>
            <CardTitle className="text-lg mt-1">
              <Badge
                variant={
                  overallStatus === "compliant" ? "default" :
                  overallStatus === "at-risk" ? "secondary" :
                  "destructive"
                }
                className="text-sm"
              >
                {overallStatus === "compliant" ? "Compliant" :
                 overallStatus === "at-risk" ? "At Risk" :
                 "Not Compliant"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <p className="text-xs text-muted-foreground">
              {overallStatus === "compliant" && "All documents in order"}
              {overallStatus === "at-risk" && "Attention required"}
              {overallStatus === "not-compliant" && "Immediate action needed"}
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Missing Documents</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">{missingCount}</CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <p className="text-xs text-muted-foreground">Requires upload</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Expiring Soon</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">{expiringCount}</CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <p className="text-xs text-muted-foreground">Next 30-60 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="pb-2 space-y-0">
            <CardDescription className="text-xs">Overdue</CardDescription>
            <CardTitle className="text-2xl font-bold mt-1">{expiredCount}</CardTitle>
          </CardHeader>
          <CardContent className="pb-3">
            <p className="text-xs text-muted-foreground">Action required</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts List */}
      {(expiringCount > 0 || expiredCount > 0) && (
        <Card className="border-l-4 border-l-secondary">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-secondary" />
              <CardTitle className="text-base">Active Alerts</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {expiringCount > 0 && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-secondary" />
                <span>{expiringCount} document{expiringCount > 1 ? "s" : ""} expiring in the next 30 days</span>
              </div>
            )}
            {expiredCount > 0 && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span>{expiredCount} overdue document{expiredCount > 1 ? "s" : ""}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Permits & Acts Section */}
      <Collapsible open={permitsOpen} onOpenChange={setPermitsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {permitsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Permits & Acts</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Building permits, land registry, notary documents
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => handleAddDocument("permits")} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Add Permit / Act
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document Type</TableHead>
                    <TableHead>Document Name</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Responsible</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {permits.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium">{doc.type}</TableCell>
                      <TableCell>{doc.name || "—"}</TableCell>
                      <TableCell>{doc.issueDate ? formatDate(doc.issueDate) : "—"}</TableCell>
                      <TableCell>{doc.expiryDate ? formatDate(doc.expiryDate) : "—"}</TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{doc.responsible || "—"}</TableCell>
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
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Upload className="h-4 w-4 mr-2" />
                              Upload
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditDocument(doc, "permits")}>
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

      {/* Safety Section */}
      <Collapsible open={safetyOpen} onOpenChange={setSafetyOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {safetyOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Safety</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    PSC, POS, DVR, safety roles and compliance
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => handleAddDocument("safety")} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Add Safety Document
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document / Role</TableHead>
                    <TableHead>Name / Person</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Checklist</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {safetyDocs.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{doc.type}</span>
                          {doc.mandatory && (
                            <Badge variant="destructive" className="text-xs">
                              Mandatory
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{doc.name || "—"}</TableCell>
                      <TableCell>{doc.issueDate ? formatDate(doc.issueDate) : "—"}</TableCell>
                      <TableCell>{doc.expiryDate ? formatDate(doc.expiryDate) : "—"}</TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell>
                        {doc.checklistStatus && (
                          <Badge
                            variant={doc.checklistStatus === "completed" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {doc.checklistStatus === "completed" ? (
                              <>
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Complete
                              </>
                            ) : (
                              "Incomplete"
                            )}
                          </Badge>
                        )}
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
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Upload className="h-4 w-4 mr-2" />
                              Upload
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditDocument(doc, "safety")}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            {doc.checklistStatus && (
                              <DropdownMenuItem>
                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                Open Checklist
                              </DropdownMenuItem>
                            )}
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

      {/* Certifications & Systems Section */}
      <Collapsible open={certificationsOpen} onOpenChange={setCertificationsOpen}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                    {certificationsOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </Button>
                </CollapsibleTrigger>
                <Award className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Certifications & Systems</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Electrical, plumbing, gas, HVAC certifications
                  </CardDescription>
                </div>
              </div>
              <Button onClick={() => handleAddDocument("certifications")} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Add Certification
              </Button>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Certification Type</TableHead>
                    <TableHead>Document Name</TableHead>
                    <TableHead>System</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Next Maintenance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {certifications.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium">{doc.type}</TableCell>
                      <TableCell>{doc.name || "—"}</TableCell>
                      <TableCell>
                        {doc.system && (
                          <Badge variant="outline" className="text-xs">
                            {doc.system}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{doc.issueDate ? formatDate(doc.issueDate) : "—"}</TableCell>
                      <TableCell>{doc.expiryDate ? formatDate(doc.expiryDate) : "—"}</TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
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
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Upload className="h-4 w-4 mr-2" />
                              Upload
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditDocument(doc, "certifications")}>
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

      {/* Document Modal */}
      <DocumentModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        category={modalCategory}
        document={editingDocument}
        onSave={handleSaveDocument}
      />
    </div>
  );
}
