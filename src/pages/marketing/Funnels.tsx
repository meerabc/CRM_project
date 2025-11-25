import { useState } from "react";
import { GitBranch, Plus, Search, MoreVertical, Copy, Edit, Trash2, Power, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NewFunnelModal from "@/modules/marketing/components/funnels/NewFunnelModal";
import RenderRequestModal from "@/components/shared/RenderRequestModal";
import { useNavigate } from "react-router-dom";

type Funnel = {
  id: string;
  name: string;
  project?: string;
  status: "draft" | "active";
  steps: number;
  conversions: number;
  lastUpdated: string;
};

const mockFunnels: Funnel[] = [
  {
    id: "1",
    name: "Torre Milano Launch Funnel",
    project: "Torre Milano",
    status: "active",
    steps: 5,
    conversions: 124,
    lastUpdated: "2 hours ago",
  },
  {
    id: "2",
    name: "Open House Registration",
    status: "draft",
    steps: 3,
    conversions: 0,
    lastUpdated: "1 day ago",
  },
  {
    id: "3",
    name: "Basic Lead Capture",
    project: "Skyline Residences",
    status: "active",
    steps: 4,
    conversions: 87,
    lastUpdated: "3 days ago",
  },
];

export default function Funnels() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewFunnelModal, setShowNewFunnelModal] = useState(false);
  const [renderModalOpen, setRenderModalOpen] = useState(false);
  const [funnels, setFunnels] = useState<Funnel[]>(mockFunnels);

  const filteredFunnels = funnels.filter((funnel) =>
    funnel.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (funnelId: string) => {
    navigate(`/marketing/funnels/builder/${funnelId}`);
  };

  const handleDuplicate = (funnelId: string) => {
    const funnel = funnels.find((f) => f.id === funnelId);
    if (funnel) {
      const newFunnel = {
        ...funnel,
        id: Date.now().toString(),
        name: `${funnel.name} (Copy)`,
        status: "draft" as const,
        conversions: 0,
        lastUpdated: "Just now",
      };
      setFunnels([...funnels, newFunnel]);
    }
  };

  const handleToggleStatus = (funnelId: string) => {
    setFunnels(
      funnels.map((f) =>
        f.id === funnelId
          ? { ...f, status: f.status === "active" ? "draft" : "active" }
          : f
      )
    );
  };

  const handleDelete = (funnelId: string) => {
    setFunnels(funnels.filter((f) => f.id !== funnelId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <GitBranch className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Funnels</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            Design and visualize your lead-conversion flows.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setRenderModalOpen(true)}>
            <Sparkles className="h-4 w-4 mr-2" />
            Add Render
          </Button>
          <Button onClick={() => setShowNewFunnelModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Funnel
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search funnels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Funnels Grid */}
      {filteredFunnels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFunnels.map((funnel) => (
            <Card key={funnel.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{funnel.name}</CardTitle>
                    {funnel.project && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {funnel.project}
                      </p>
                    )}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(funnel.id)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDuplicate(funnel.id)}>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleToggleStatus(funnel.id)}>
                        <Power className="h-4 w-4 mr-2" />
                        {funnel.status === "active" ? "Deactivate" : "Activate"}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleDelete(funnel.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant={funnel.status === "active" ? "default" : "secondary"}>
                      {funnel.status === "active" ? "Active" : "Draft"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {funnel.steps} steps
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Conversions</span>
                    <span className="font-medium">{funnel.conversions}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Updated {funnel.lastUpdated}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleEdit(funnel.id)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Funnel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <GitBranch className="h-16 w-16 mx-auto text-muted-foreground" />
            <div>
              <h3 className="text-lg font-semibold mb-2">No funnels found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search"
                  : "Create your first funnel to convert leads into clients."}
              </p>
              {!searchQuery && (
                <Button onClick={() => setShowNewFunnelModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Funnel
                </Button>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* New Funnel Modal */}
      <NewFunnelModal
        open={showNewFunnelModal}
        onOpenChange={setShowNewFunnelModal}
      />

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext="Funnel render assets"
      />
    </div>
  );
}
