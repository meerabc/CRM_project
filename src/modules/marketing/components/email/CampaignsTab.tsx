import { useState } from "react";
import { Search, MoreVertical, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusOptions = [
  { id: "draft", label: "Draft", color: "bg-gray-500" },
  { id: "scheduled", label: "Scheduled", color: "bg-blue-500" },
  { id: "sent", label: "Sent", color: "bg-green-500" },
];

const typeOptions = [
  { id: "newsletter", label: "Newsletter" },
  { id: "announcement", label: "Announcement" },
  { id: "follow-up", label: "Follow-Up" },
];

type Campaign = {
  id: string;
  name: string;
  type: string;
  project?: string;
  status: "draft" | "scheduled" | "sent";
  scheduledDate?: string;
  openRate?: number;
  ctr?: number;
};

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "New Property Launch - Milan Downtown",
    type: "announcement",
    project: "Torre Milano",
    status: "scheduled",
    scheduledDate: "2025-11-22 10:00",
  },
  {
    id: "2",
    name: "Monthly Newsletter - November",
    type: "newsletter",
    status: "sent",
    scheduledDate: "2025-11-01 09:00",
    openRate: 42.3,
    ctr: 8.7,
  },
  {
    id: "3",
    name: "Post-Visit Follow-Up",
    type: "follow-up",
    project: "Marina Bay",
    status: "draft",
  },
];

export default function CampaignsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
    statusOptions.map((s) => s.id)
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    typeOptions.map((t) => t.id)
  );
  const [filtersOpen, setFiltersOpen] = useState(true);

  const toggleStatus = (id: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleType = (id: string) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const getStatusBadge = (status: string) => {
    const option = statusOptions.find((s) => s.id === status);
    return (
      <Badge variant="secondary" className={option?.color}>
        {option?.label}
      </Badge>
    );
  };

  const filteredCampaigns = mockCampaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatuses.includes(campaign.status);
    const matchesType = selectedTypes.includes(campaign.type);
    return matchesSearch && matchesStatus && matchesType;
  });

  if (mockCampaigns.length === 0) {
    return (
      <Card className="p-12">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
            <Mail className="h-12 w-12 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No email campaigns yet
            </h3>
            <p className="text-muted-foreground mt-1">
              Create your first email campaign to communicate with leads and clients.
            </p>
          </div>
          <Button>Create Campaign</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="flex gap-6">
      {/* Filters Panel */}
      <Card className="w-64 p-4 h-fit flex-shrink-0">
        <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Filters</h3>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Search Campaigns</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Status Filters */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Status</Label>
                {statusOptions.map((status) => (
                  <div key={status.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onCheckedChange={() => toggleStatus(status.id)}
                    />
                    <Label
                      htmlFor={status.id}
                      className="flex items-center gap-2 cursor-pointer font-normal"
                    >
                      <div className={`w-2 h-2 rounded-full ${status.color}`} />
                      <span>{status.label}</span>
                    </Label>
                  </div>
                ))}
              </div>

              {/* Type Filters */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Campaign Type</Label>
                {typeOptions.map((type) => (
                  <div key={type.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={type.id}
                      checked={selectedTypes.includes(type.id)}
                      onCheckedChange={() => toggleType(type.id)}
                    />
                    <Label htmlFor={type.id} className="cursor-pointer font-normal">
                      {type.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Campaigns Table */}
      <Card className="flex-1">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Associated Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Scheduled Date</TableHead>
              <TableHead>Open Rate</TableHead>
              <TableHead>CTR</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium">{campaign.name}</TableCell>
                <TableCell className="capitalize">{campaign.type}</TableCell>
                <TableCell>{campaign.project || "-"}</TableCell>
                <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                <TableCell>{campaign.scheduledDate || "-"}</TableCell>
                <TableCell>
                  {campaign.openRate ? `${campaign.openRate}%` : "-"}
                </TableCell>
                <TableCell>{campaign.ctr ? `${campaign.ctr}%` : "-"}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
