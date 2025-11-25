import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Site } from "@/types/site";
import { getSites } from "@/services/sitesService";
import { toast } from "sonner";

export default function SitesOverview() {
  const navigate = useNavigate();
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      setLoading(true);
      const data = await getSites();
      setSites(data);
    } catch (error) {
      toast.error("Failed to load construction sites");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSites = sites.filter((site) =>
    site.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.supervisorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: Site["status"]) => {
    const variants: Record<Site["status"], { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
      PLANNING: { variant: "secondary", label: "Planning" },
      IN_PROGRESS: { variant: "default", label: "In Progress" },
      ON_HOLD: { variant: "outline", label: "On Hold" },
      COMPLETED: { variant: "secondary", label: "Completed" },
      DELAYED: { variant: "destructive", label: "Delayed" },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getTimelineIndicator = (variance: number) => {
    if (variance === 0) {
      return (
        <div className="flex items-center gap-2">
          <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
            <div className="h-full w-full bg-primary" />
          </div>
          <span className="text-xs text-muted-foreground">On time</span>
        </div>
      );
    }
    
    const isAhead = variance > 0;
    return (
      <div className="flex items-center gap-2">
        <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
          <div className={`h-full w-full ${isAhead ? "bg-primary" : "bg-destructive"}`} />
        </div>
        <span className={`text-xs font-medium ${isAhead ? "text-primary" : "text-destructive"}`}>
          {isAhead ? "+" : ""}{variance}d
        </span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-10 w-48" />
        </div>
        <Skeleton className="h-10 w-full" />
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Construction Sites</h1>
          <p className="text-muted-foreground">Manage and monitor all construction projects</p>
        </div>
        <Button onClick={() => navigate("/construction/projects/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Construction Site
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search sites or supervisors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Timeline</TableHead>
              <TableHead>Project Supervisor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSites.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No construction sites found
                </TableCell>
              </TableRow>
            ) : (
              filteredSites.map((site) => (
                <TableRow
                  key={site.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => navigate(`/construction/sites/${site.id}`)}
                >
                  <TableCell className="font-medium">{site.projectName}</TableCell>
                  <TableCell>{getStatusBadge(site.status)}</TableCell>
                  <TableCell>{formatDate(site.endDate)}</TableCell>
                  <TableCell>{getTimelineIndicator(site.timelineVariance)}</TableCell>
                  <TableCell>{site.supervisorName}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
