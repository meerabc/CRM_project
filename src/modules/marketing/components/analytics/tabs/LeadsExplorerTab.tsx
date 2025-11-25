import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Search, Mail, Phone, MessageSquare, Calendar } from "lucide-react";

const mockLeads = [
  {
    id: 1,
    name: "Marco Rossi",
    project: "Residenza Verde",
    source: "Google Ads",
    campaign: "Spring Launch",
    funnelStep: "Appointment",
    agent: "Sofia Bianchi",
    tags: ["Hot Lead", "First Time Buyer"],
    lastActivity: "2h ago",
    status: "Active",
  },
  {
    id: 2,
    name: "Laura Ferrari",
    project: "Torre Marina",
    source: "Meta Ads",
    campaign: "Property Showcase",
    funnelStep: "AI Qualification",
    agent: "Luca Romano",
    tags: ["Investor"],
    lastActivity: "5h ago",
    status: "Active",
  },
  {
    id: 3,
    name: "Giuseppe Conti",
    project: "Vista Lago",
    source: "LinkedIn",
    campaign: "Professional Network",
    funnelStep: "Email Confirm",
    agent: "Maria Greco",
    tags: ["High Value", "Returning"],
    lastActivity: "1d ago",
    status: "Nurturing",
  },
  {
    id: 4,
    name: "Anna Marino",
    project: "Parco Città",
    source: "Organic",
    campaign: "-",
    funnelStep: "Completed",
    agent: "Marco Villa",
    tags: ["Converted"],
    lastActivity: "3d ago",
    status: "Closed",
  },
];

export default function LeadsExplorerTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredLeads = mockLeads.filter((lead) =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLeadClick = (lead: any) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, project, or source..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline">Filters</Button>
          </div>
        </CardContent>
      </Card>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Leads ({filteredLeads.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lead Name</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Funnel Step</TableHead>
                <TableHead>Agent</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow
                  key={lead.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleLeadClick(lead)}
                >
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>{lead.project}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{lead.source}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{lead.campaign}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{lead.funnelStep}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{lead.agent}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {lead.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{lead.lastActivity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        lead.status === "Active"
                          ? "default"
                          : lead.status === "Closed"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Lead Detail Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selectedLead && (
            <>
              <SheetHeader>
                <SheetTitle className="text-2xl">{selectedLead.name}</SheetTitle>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {/* Lead Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Lead Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Project</p>
                        <p className="font-medium">{selectedLead.project}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Agent</p>
                        <p className="font-medium">{selectedLead.agent}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Source</p>
                        <Badge variant="outline">{selectedLead.source}</Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge>{selectedLead.status}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Activity Timeline</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-3">
                      <div className="mt-1">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">Appointment Scheduled</p>
                        <p className="text-sm text-muted-foreground">Meeting with {selectedLead.agent}</p>
                        <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="mt-1">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <MessageSquare className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">AI Chat Conversation</p>
                        <p className="text-sm text-muted-foreground">Qualified lead, interested in 3-bedroom units</p>
                        <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="mt-1">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Mail className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">Email Opened</p>
                        <p className="text-sm text-muted-foreground">Property brochure viewed</p>
                        <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="mt-1">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Phone className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">Form Submitted</p>
                        <p className="text-sm text-muted-foreground">Via {selectedLead.campaign} landing page</p>
                        <p className="text-xs text-muted-foreground mt-1">2 days ago</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">No notes yet. (UI Placeholder)</p>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
